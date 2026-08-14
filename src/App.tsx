import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { MetricsBar } from './components/MetricsBar';
import { AttentionRadar } from './components/AttentionRadar';
import { DailyStaffQueue } from './components/DailyStaffQueue';
import { ViewModeTabs } from './components/ViewModeTabs';
import { DeliverablesTable } from './components/DeliverablesTable';
import { ApprovalsQueue } from './components/ApprovalsQueue';
import { StaffBoardView } from './components/StaffBoardView';
import { DeliverableDetailModal } from './components/DeliverableDetailModal';
import { AddDeliverableModal } from './components/AddDeliverableModal';
import { DailyBriefingModal } from './components/DailyBriefingModal';
import { ClientNudgeModal } from './components/ClientNudgeModal';
import { INITIAL_DELIVERABLES, INITIAL_STAFF } from './data/initialData';
import { Deliverable, DeliverableStatus, Priority, StaffMember, ViewMode } from './types';
import { isDateOverdue, isDateToday } from './utils/opsUtils';

const STORAGE_KEY_DELIVERABLES = 'apex_ops_deliverables_v1';
const STORAGE_KEY_STAFF = 'apex_ops_staff_v1';

export default function App() {
  // Persistence state
  const [deliverables, setDeliverables] = useState<Deliverable[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DELIVERABLES);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading saved deliverables', e);
    }
    return INITIAL_DELIVERABLES;
  });

  const [staff, setStaff] = useState<StaffMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STAFF);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading saved staff', e);
    }
    return INITIAL_STAFF;
  });

  // Save on updates
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DELIVERABLES, JSON.stringify(deliverables));
    } catch (e) {
      console.error(e);
    }
  }, [deliverables]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STAFF, JSON.stringify(staff));
    } catch (e) {
      console.error(e);
    }
  }, [staff]);

  // UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('all_deliverables');
  const [selectedStaffId, setSelectedStaffId] = useState<string | null>(null);
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [quickFilter, setQuickFilter] = useState<string>('all');

  // Modals state
  const [detailDeliverable, setDetailDeliverable] = useState<Deliverable | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBriefingModalOpen, setIsBriefingModalOpen] = useState(false);
  const [nudgeDeliverable, setNudgeDeliverable] = useState<Deliverable | null>(null);

  // Quick reset to sample demo data
  const handleResetData = () => {
    if (window.confirm('Reset all operational data back to the clean sample workflow state?')) {
      setDeliverables(INITIAL_DELIVERABLES);
      setStaff(INITIAL_STAFF);
      setSelectedStaffId(null);
      setSearchQuery('');
      setPriorityFilter('all');
      setStatusFilter('all');
      setQuickFilter('all');
      setViewMode('all_deliverables');
    }
  };

  // Actions on deliverables
  const handleUpdateStatus = (id: string, newStatus: DeliverableStatus) => {
    setDeliverables(prev => prev.map(d => {
      if (d.id !== id) return d;
      let newApprovalState = d.approvalState;
      let newProgress = d.progress;
      let waitingDays = d.waitingClientDays;

      if (newStatus === 'awaiting_approval') {
        newApprovalState = 'waiting_client';
        waitingDays = 1;
      } else if (newStatus === 'completed') {
        newApprovalState = 'approved';
        newProgress = 100;
        waitingDays = 0;
      }

      return {
        ...d,
        status: newStatus,
        approvalState: newApprovalState,
        progress: newProgress,
        waitingClientDays: waitingDays,
        lastUpdated: 'Just now'
      };
    }));
  };

  const handleToggleChecklist = (deliverableId: string, checklistId: string) => {
    setDeliverables(prev => prev.map(d => {
      if (d.id !== deliverableId) return d;
      const updatedChecklist = d.checklist.map(item => 
        item.id === checklistId ? { ...item, done: !item.done } : item
      );
      const completed = updatedChecklist.filter(i => i.done).length;
      const newProgress = updatedChecklist.length > 0 
        ? Math.round((completed / updatedChecklist.length) * 100) 
        : d.progress;

      return {
        ...d,
        checklist: updatedChecklist,
        progress: newProgress,
        status: newProgress === 100 ? 'completed' : d.status,
        lastUpdated: 'Just now'
      };
    }));
  };

  const handleSaveDeliverable = (updated: Deliverable) => {
    setDeliverables(prev => prev.map(d => d.id === updated.id ? updated : d));
  };

  const handleAddDeliverable = (newItem: Deliverable) => {
    setDeliverables(prev => [newItem, ...prev]);
  };

  const handleMarkApproved = (id: string) => {
    handleUpdateStatus(id, 'completed');
  };

  const handleRequestRevisions = (id: string) => {
    setDeliverables(prev => prev.map(d => {
      if (d.id !== id) return d;
      return {
        ...d,
        status: 'in_progress',
        approvalState: 'revision_requested',
        waitingClientDays: 0,
        notes: d.notes + ' [Client requested revisions on ' + new Date().toLocaleDateString() + ']'
      };
    }));
  };

  const handleResolveBlocker = (id: string) => {
    setDeliverables(prev => prev.map(d => {
      if (d.id !== id) return d;
      return {
        ...d,
        status: 'in_progress',
        blockerReason: undefined,
        lastUpdated: 'Blocker cleared'
      };
    }));
  };

  // Quick filter handlers from Metrics Bar
  const handleSelectQuickFilter = (filterKey: string) => {
    setQuickFilter(filterKey);
    if (filterKey === 'awaiting_approval') {
      setViewMode('approvals_hub');
    } else if (filterKey === 'due_today') {
      setViewMode('due_today_focus');
    } else {
      if (viewMode === 'approvals_hub' || viewMode === 'due_today_focus') {
        setViewMode('all_deliverables');
      }
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedStaffId(null);
    setPriorityFilter('all');
    setStatusFilter('all');
    setQuickFilter('all');
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery) count++;
    if (selectedStaffId) count++;
    if (priorityFilter !== 'all') count++;
    if (statusFilter !== 'all') count++;
    if (quickFilter !== 'all') count++;
    return count;
  }, [searchQuery, selectedStaffId, priorityFilter, statusFilter, quickFilter]);

  // Filtered dataset
  const filteredDeliverables = useMemo(() => {
    return deliverables.filter((item) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchClient = item.clientName.toLowerCase().includes(q);
        const matchStaff = item.assigneeName.toLowerCase().includes(q);
        const matchCode = item.projectCode.toLowerCase().includes(q);
        const matchTag = item.tags.some(t => t.toLowerCase().includes(q));
        if (!matchTitle && !matchClient && !matchStaff && !matchCode && !matchTag) {
          return false;
        }
      }

      // Staff filter
      if (selectedStaffId && item.assigneeId !== selectedStaffId) {
        return false;
      }

      // Priority filter
      if (priorityFilter !== 'all' && item.priority !== priorityFilter) {
        return false;
      }

      // Status filter
      if (statusFilter !== 'all' && item.status !== statusFilter) {
        return false;
      }

      // Quick filter from metrics
      if (quickFilter === 'due_today') {
        if (!isDateToday(item.dueDate) || item.status === 'completed') return false;
      } else if (quickFilter === 'awaiting_approval') {
        if (item.approvalState !== 'waiting_client' && item.status !== 'awaiting_approval') return false;
      } else if (quickFilter === 'overdue') {
        if (!isDateOverdue(item.dueDate, item.status) && item.status !== 'blocked') return false;
      } else if (quickFilter === 'in_progress') {
        if (item.status !== 'in_progress' && item.status !== 'pending_review') return false;
      }

      // View mode special filtering
      if (viewMode === 'due_today_focus') {
        if (!isDateToday(item.dueDate) || item.status === 'completed') return false;
      }

      return true;
    });
  }, [deliverables, searchQuery, selectedStaffId, priorityFilter, statusFilter, quickFilter, viewMode]);

  // Counts for tabs
  const tabCounts = useMemo(() => {
    return {
      all: deliverables.length,
      approvals: deliverables.filter(d => d.approvalState === 'waiting_client' || d.status === 'awaiting_approval').length,
      dueToday: deliverables.filter(d => isDateToday(d.dueDate) && d.status !== 'completed').length
    };
  }, [deliverables]);

  return (
    <div className="min-h-screen bg-slate-100/60 text-slate-900 flex flex-col font-sans selection:bg-slate-900 selection:text-white">
      
      {/* Top Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenBriefingModal={() => setIsBriefingModalOpen(true)}
        onResetData={handleResetData}
        activeFilterCount={activeFilterCount}
        onClearFilters={handleClearFilters}
      />

      {/* Main Single-Screen Command Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        
        {/* KPI & Answer Metrics */}
        <MetricsBar
          deliverables={deliverables}
          staff={staff}
          activeFilter={quickFilter}
          onSelectFilter={handleSelectQuickFilter}
        />

        {/* Immediate Action Radar */}
        <AttentionRadar
          deliverables={deliverables}
          onOpenDetail={(d) => setDetailDeliverable(d)}
          onOpenNudgeModal={(d) => setNudgeDeliverable(d)}
          onQuickResolveBlocker={handleResolveBlocker}
        />

        {/* Staff Queue & Workload Selector */}
        <DailyStaffQueue
          staff={staff}
          deliverables={deliverables}
          selectedStaffId={selectedStaffId}
          onSelectStaff={setSelectedStaffId}
        />

        {/* View mode switcher & secondary filters */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
          <ViewModeTabs
            currentMode={viewMode}
            onSelectMode={(mode) => {
              setViewMode(mode);
              if (mode === 'all_deliverables') setQuickFilter('all');
            }}
            priorityFilter={priorityFilter}
            onSelectPriority={setPriorityFilter}
            statusFilter={statusFilter}
            onSelectStatus={setStatusFilter}
            counts={tabCounts}
          />

          {/* Active view component */}
          {viewMode === 'approvals_hub' ? (
            <ApprovalsQueue
              deliverables={filteredDeliverables}
              onOpenDetail={(d) => setDetailDeliverable(d)}
              onOpenNudgeModal={(d) => setNudgeDeliverable(d)}
              onMarkApproved={handleMarkApproved}
              onRequestRevisions={handleRequestRevisions}
            />
          ) : viewMode === 'staff_queues' ? (
            <StaffBoardView
              staff={staff}
              deliverables={filteredDeliverables}
              onOpenDetail={(d) => setDetailDeliverable(d)}
            />
          ) : (
            <DeliverablesTable
              deliverables={filteredDeliverables}
              staff={staff}
              onOpenDetail={(d) => setDetailDeliverable(d)}
              onUpdateStatus={handleUpdateStatus}
              onToggleChecklist={handleToggleChecklist}
              onOpenNudgeModal={(d) => setNudgeDeliverable(d)}
            />
          )}
        </div>

      </main>

      {/* Footer Info */}
      <footer className="border-t border-slate-200 bg-white py-3 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Apex Operations Command • Single-Screen Workflow Engine</span>
          <span className="text-3xs text-slate-400">One Screen • One Source of Truth • Clear Ownership • Better Execution</span>
        </div>
      </footer>

      {/* Modals & Drawers */}
      {detailDeliverable && (
        <DeliverableDetailModal
          deliverable={detailDeliverable}
          staff={staff}
          onClose={() => setDetailDeliverable(null)}
          onSave={handleSaveDeliverable}
          onOpenNudgeModal={(d) => setNudgeDeliverable(d)}
        />
      )}

      {isAddModalOpen && (
        <AddDeliverableModal
          isOpen={isAddModalOpen}
          staff={staff}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddDeliverable}
        />
      )}

      {isBriefingModalOpen && (
        <DailyBriefingModal
          isOpen={isBriefingModalOpen}
          onClose={() => setIsBriefingModalOpen(false)}
          deliverables={deliverables}
          staff={staff}
        />
      )}

      {nudgeDeliverable && (
        <ClientNudgeModal
          deliverable={nudgeDeliverable}
          onClose={() => setNudgeDeliverable(null)}
        />
      )}

    </div>
  );
}
