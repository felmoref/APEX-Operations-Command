import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  UserCheck, 
  MoreHorizontal, 
  ArrowUpRight, 
  CheckSquare, 
  Send,
  AlertCircle,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { Deliverable, DeliverableStatus, Priority, StaffMember } from '../types';
import { formatHumanDeadline, getDeliverableUrgency, isDateOverdue, isDateToday } from '../utils/opsUtils';

interface DeliverablesTableProps {
  deliverables: Deliverable[];
  staff: StaffMember[];
  onOpenDetail: (deliverable: Deliverable) => void;
  onUpdateStatus: (id: string, status: DeliverableStatus) => void;
  onToggleChecklist: (deliverableId: string, checklistId: string) => void;
  onOpenNudgeModal: (deliverable: Deliverable) => void;
}

export const DeliverablesTable: React.FC<DeliverablesTableProps> = ({
  deliverables,
  staff,
  onOpenDetail,
  onUpdateStatus,
  onToggleChecklist,
  onOpenNudgeModal
}) => {
  if (deliverables.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 mb-1">No deliverables match current filters</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Try clearing your search query, adjusting status or staff filters, or add a new deliverable.
        </p>
      </div>
    );
  }

  const getPriorityBadge = (priority: Priority) => {
    switch (priority) {
      case 'urgent':
        return <span className="px-2 py-0.5 rounded text-2xs font-extrabold bg-rose-100 text-rose-800 border border-rose-200">URGENT</span>;
      case 'high':
        return <span className="px-2 py-0.5 rounded text-2xs font-bold bg-amber-100 text-amber-800 border border-amber-200">HIGH</span>;
      case 'medium':
        return <span className="px-2 py-0.5 rounded text-2xs font-medium bg-slate-100 text-slate-700">MED</span>;
      case 'low':
        return <span className="px-2 py-0.5 rounded text-2xs font-medium bg-slate-50 text-slate-500">LOW</span>;
    }
  };

  const getStatusBadge = (status: DeliverableStatus, deliverable: Deliverable) => {
    switch (status) {
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            In Production
          </span>
        );
      case 'pending_review':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            Internal QA Review
          </span>
        );
      case 'awaiting_approval':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <UserCheck className="w-3 h-3" />
            Waiting Client ({deliverable.waitingClientDays || 1}d)
          </span>
        );
      case 'blocked':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <ShieldAlert className="w-3 h-3" />
            Blocked
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700">
            {status.replace('_', ' ')}
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-3xs font-extrabold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-4 w-44">Client & Project</th>
              <th className="py-3 px-4 min-w-[220px]">Deliverable & Scope</th>
              <th className="py-3 px-4 w-36">Owner</th>
              <th className="py-3 px-4 w-36">Deadline</th>
              <th className="py-3 px-4 w-32">Priority</th>
              <th className="py-3 px-4 w-40">Progress</th>
              <th className="py-3 px-4 w-44">Operational Status</th>
              <th className="py-3 px-4 text-right w-24">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {deliverables.map((item) => {
              const isOverdue = isDateOverdue(item.dueDate, item.status);
              const isToday = isDateToday(item.dueDate);
              const isWaitingClient = item.approvalState === 'waiting_client';
              const completedTasksCount = item.checklist.filter(c => c.done).length;

              return (
                <tr 
                  key={item.id}
                  className={`hover:bg-slate-50/70 transition-colors group ${
                    isOverdue && item.status !== 'completed' ? 'bg-rose-50/30' : ''
                  }`}
                >
                  {/* Client & Project */}
                  <td className="py-3.5 px-4 align-top">
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 tracking-tight text-xs">
                          {item.clientName}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-2xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-600 bg-slate-100 px-1 py-0.2 rounded">
                          {item.projectCode}
                        </span>
                        <span>• {item.clientTier}</span>
                      </div>
                    </div>
                  </td>

                  {/* Deliverable Title & Category */}
                  <td className="py-3.5 px-4 align-top">
                    <div className="flex flex-col gap-1">
                      <button
                        onClick={() => onOpenDetail(item)}
                        className="text-left font-bold text-slate-900 hover:text-blue-600 transition-colors text-xs line-clamp-2 cursor-pointer"
                      >
                        {item.title}
                      </button>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-2xs font-semibold px-1.5 py-0.2 rounded bg-slate-100 text-slate-600">
                          {item.category}
                        </span>

                        {item.status === 'blocked' && (
                          <span className="text-2xs font-bold text-rose-700 bg-rose-100/80 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                            <AlertCircle className="w-2.5 h-2.5" />
                            {item.blockerReason ? 'Blocked on client info' : 'Blocked'}
                          </span>
                        )}

                        {isWaitingClient && (
                          <button
                            onClick={() => onOpenNudgeModal(item)}
                            className="text-3xs font-bold text-blue-700 bg-blue-100/70 hover:bg-blue-200/80 px-1.5 py-0.2 rounded flex items-center gap-0.5 transition-colors cursor-pointer"
                          >
                            <Send className="w-2.5 h-2.5" />
                            Nudge {item.clientContact.name.split(' ')[0]}
                          </button>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Owner */}
                  <td className="py-3.5 px-4 align-top">
                    <div className="flex items-center gap-2">
                      <img
                        src={item.assigneeAvatar}
                        alt={item.assigneeName}
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover ring-1 ring-slate-200"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 truncate text-xs">
                          {item.assigneeName.split(' ')[0]} {item.assigneeName.split(' ')[1]?.[0]}.
                        </div>
                        <div className="text-3xs text-slate-500 truncate">
                          {item.assigneeRole.split(' ')[0]}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Deadline & Urgency */}
                  <td className="py-3.5 px-4 align-top">
                    <div className="flex flex-col gap-0.5">
                      <div className={`font-bold text-xs flex items-center gap-1 ${
                        isOverdue && item.status !== 'completed'
                          ? 'text-rose-600'
                          : isToday && item.status !== 'completed'
                          ? 'text-amber-700'
                          : 'text-slate-800'
                      }`}>
                        {isOverdue && item.status !== 'completed' && <AlertTriangle className="w-3 h-3 text-rose-500" />}
                        {isToday && item.status !== 'completed' && <Clock className="w-3 h-3 text-amber-500" />}
                        <span>{formatHumanDeadline(item.dueDate, item.dueTime)}</span>
                      </div>
                      <span className="text-3xs text-slate-400 font-medium">
                        {item.dueDate}
                      </span>
                    </div>
                  </td>

                  {/* Priority */}
                  <td className="py-3.5 px-4 align-top">
                    {getPriorityBadge(item.priority)}
                  </td>

                  {/* Progress & Checklist */}
                  <td className="py-3.5 px-4 align-top">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-2xs font-semibold text-slate-600">
                        <span>{item.progress}%</span>
                        <span className="text-3xs text-slate-500">
                          {completedTasksCount}/{item.checklist.length} subtasks
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all ${
                            item.progress === 100 
                              ? 'bg-emerald-500' 
                              : item.status === 'blocked'
                              ? 'bg-rose-500'
                              : 'bg-indigo-600'
                          }`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Status Dropdown */}
                  <td className="py-3.5 px-4 align-top">
                    <div className="flex flex-col gap-1">
                      <select
                        id={`select-status-${item.id}`}
                        value={item.status}
                        onChange={(e) => onUpdateStatus(item.id, e.target.value as DeliverableStatus)}
                        className="text-xs font-bold bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 py-1 px-2 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-900 cursor-pointer transition-colors"
                      >
                        <option value="in_progress">⚡ In Production</option>
                        <option value="pending_review">🔍 QA Review</option>
                        <option value="awaiting_approval">⏳ Awaiting Client</option>
                        <option value="blocked">🚫 Blocked</option>
                        <option value="completed">✅ Completed</option>
                      </select>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 align-top text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        id={`btn-open-detail-${item.id}`}
                        onClick={() => onOpenDetail(item)}
                        className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                        title="View deliverable details & subtasks"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
