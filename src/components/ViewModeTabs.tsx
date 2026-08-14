import React from 'react';
import { 
  LayoutGrid, 
  UserCheck, 
  Users, 
  Clock, 
  Filter, 
  CheckCircle2, 
  AlertOctagon,
  Sparkles
} from 'lucide-react';
import { ViewMode } from '../types';

interface ViewModeTabsProps {
  currentMode: ViewMode;
  onSelectMode: (mode: ViewMode) => void;
  priorityFilter: string;
  onSelectPriority: (p: string) => void;
  statusFilter: string;
  onSelectStatus: (s: string) => void;
  counts: {
    all: number;
    approvals: number;
    dueToday: number;
  };
}

export const ViewModeTabs: React.FC<ViewModeTabsProps> = ({
  currentMode,
  onSelectMode,
  priorityFilter,
  onSelectPriority,
  statusFilter,
  onSelectStatus,
  counts
}) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4 pb-2 border-b border-slate-200">
      
      {/* Main Mode Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
        <button
          id="tab-all-deliverables"
          onClick={() => onSelectMode('all_deliverables')}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            currentMode === 'all_deliverables'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>All Deliverables</span>
          <span className={`px-1.5 py-0.2 rounded-full text-2xs font-extrabold ${
            currentMode === 'all_deliverables' ? 'bg-slate-800 text-slate-200' : 'bg-slate-200 text-slate-700'
          }`}>
            {counts.all}
          </span>
        </button>

        <button
          id="tab-approvals-hub"
          onClick={() => onSelectMode('approvals_hub')}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            currentMode === 'approvals_hub'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-blue-50'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Client Approvals</span>
          <span className={`px-1.5 py-0.2 rounded-full text-2xs font-extrabold ${
            currentMode === 'approvals_hub' ? 'bg-blue-700 text-white' : 'bg-blue-100 text-blue-800'
          }`}>
            {counts.approvals}
          </span>
        </button>

        <button
          id="tab-due-today"
          onClick={() => onSelectMode('due_today_focus')}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            currentMode === 'due_today_focus'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-amber-50'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Due Today Focus</span>
          <span className={`px-1.5 py-0.2 rounded-full text-2xs font-extrabold ${
            currentMode === 'due_today_focus' ? 'bg-amber-700 text-white' : 'bg-amber-100 text-amber-900'
          }`}>
            {counts.dueToday}
          </span>
        </button>

        <button
          id="tab-staff-queues"
          onClick={() => onSelectMode('staff_queues')}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            currentMode === 'staff_queues'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-indigo-50'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Staff Columns</span>
        </button>
      </div>

      {/* Secondary Priority & Status filters */}
      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        {/* Priority Filter */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <span className="text-2xs font-bold text-slate-500 uppercase px-1 hidden sm:inline">Priority:</span>
          {['all', 'urgent', 'high'].map((p) => (
            <button
              key={p}
              onClick={() => onSelectPriority(p)}
              className={`px-2 py-0.5 rounded text-2xs font-bold capitalize transition-colors ${
                priorityFilter === p 
                  ? 'bg-white text-slate-900 shadow-2xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <span className="text-2xs font-bold text-slate-500 uppercase px-1 hidden sm:inline">Status:</span>
          <select
            id="select-status-filter"
            value={statusFilter}
            onChange={(e) => onSelectStatus(e.target.value)}
            className="text-2xs font-bold bg-transparent text-slate-700 py-0.5 px-1 rounded focus:outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="in_progress">In Progress</option>
            <option value="pending_review">Pending Internal Review</option>
            <option value="awaiting_approval">Awaiting Client</option>
            <option value="blocked">Blocked</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

    </div>
  );
};
