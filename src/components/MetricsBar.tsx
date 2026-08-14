import React from 'react';
import { 
  Clock, 
  UserCheck, 
  AlertTriangle, 
  PlayCircle, 
  Users,
  ChevronRight
} from 'lucide-react';
import { Deliverable, StaffMember } from '../types';
import { isDateToday, isDateOverdue } from '../utils/opsUtils';

interface MetricsBarProps {
  deliverables: Deliverable[];
  staff: StaffMember[];
  activeFilter: string;
  onSelectFilter: (filterKey: string) => void;
}

export const MetricsBar: React.FC<MetricsBarProps> = ({
  deliverables,
  staff,
  activeFilter,
  onSelectFilter
}) => {
  const dueTodayItems = deliverables.filter(d => isDateToday(d.dueDate) && d.status !== 'completed');
  const awaitingApprovalItems = deliverables.filter(d => d.approvalState === 'waiting_client' && d.status !== 'completed');
  const overdueItems = deliverables.filter(d => isDateOverdue(d.dueDate, d.status) || d.status === 'blocked');
  const inProgressItems = deliverables.filter(d => (d.status === 'in_progress' || d.status === 'pending_review'));
  
  // Total active load
  const totalTasks = deliverables.filter(d => d.status !== 'completed').length;
  const maxCapacity = staff.reduce((acc, s) => acc + s.capacityLimit, 0);
  const capacityPct = Math.round((totalTasks / (maxCapacity || 1)) * 100);

  const longestApprovalWait = awaitingApprovalItems.reduce((max, d) => Math.max(max, d.waitingClientDays || 0), 0);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        
        {/* 1. Due Today */}
        <button
          id="metric-due-today"
          onClick={() => onSelectFilter(activeFilter === 'due_today' ? 'all' : 'due_today')}
          className={`text-left p-3.5 rounded-xl border transition-all relative overflow-hidden group ${
            activeFilter === 'due_today'
              ? 'bg-amber-500/10 border-amber-500 ring-2 ring-amber-500/20'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Due Today
            </span>
            <div className={`p-1.5 rounded-lg ${dueTodayItems.length > 0 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              {dueTodayItems.length}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              deliverables
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs font-medium">
            <span className={dueTodayItems.length > 0 ? 'text-amber-700 font-semibold' : 'text-slate-500'}>
              {dueTodayItems.length > 0 ? 'Target: EOD Signoff' : 'All clear for today'}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        {/* 2. Client Approvals */}
        <button
          id="metric-awaiting-approval"
          onClick={() => onSelectFilter(activeFilter === 'awaiting_approval' ? 'all' : 'awaiting_approval')}
          className={`text-left p-3.5 rounded-xl border transition-all relative overflow-hidden group ${
            activeFilter === 'awaiting_approval'
              ? 'bg-blue-500/10 border-blue-500 ring-2 ring-blue-500/20'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Client Approvals
            </span>
            <div className={`p-1.5 rounded-lg ${awaitingApprovalItems.length > 0 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              {awaitingApprovalItems.length}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              waiting client
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs font-medium">
            <span className={longestApprovalWait >= 3 ? 'text-amber-700 font-semibold' : 'text-slate-500'}>
              {longestApprovalWait > 0 ? `Max stall: ${longestApprovalWait} days` : 'No stalled reviews'}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        {/* 3. Overdue & Blockers */}
        <button
          id="metric-overdue-blockers"
          onClick={() => onSelectFilter(activeFilter === 'overdue' ? 'all' : 'overdue')}
          className={`text-left p-3.5 rounded-xl border transition-all relative overflow-hidden group ${
            activeFilter === 'overdue'
              ? 'bg-rose-500/10 border-rose-500 ring-2 ring-rose-500/20'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Overdue / Blocked
            </span>
            <div className={`p-1.5 rounded-lg ${overdueItems.length > 0 ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'}`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-rose-600 tracking-tight">
              {overdueItems.length}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              require triage
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs font-medium">
            <span className={overdueItems.length > 0 ? 'text-rose-600 font-semibold' : 'text-emerald-600'}>
              {overdueItems.length > 0 ? 'Action required' : 'Zero blockers'}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        {/* 4. Active In Progress */}
        <button
          id="metric-in-progress"
          onClick={() => onSelectFilter(activeFilter === 'in_progress' ? 'all' : 'in_progress')}
          className={`text-left p-3.5 rounded-xl border transition-all relative overflow-hidden group ${
            activeFilter === 'in_progress'
              ? 'bg-indigo-500/10 border-indigo-500 ring-2 ring-indigo-500/20'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              In Production
            </span>
            <div className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
              <PlayCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              {inProgressItems.length}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              active deliverables
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs font-medium">
            <span className="text-slate-500">
              Tracked across 5 clients
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        {/* 5. Team Capacity */}
        <div
          id="metric-team-capacity"
          className="p-3.5 rounded-xl border border-slate-200 bg-white"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Team Capacity
            </span>
            <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              {capacityPct}%
            </span>
            <span className="text-xs text-slate-500 font-medium">
              utilization
            </span>
          </div>
          <div className="mt-2">
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all ${
                  capacityPct > 85 ? 'bg-rose-500' : capacityPct > 70 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(capacityPct, 100)}%` }}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
