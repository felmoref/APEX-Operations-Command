import React from 'react';
import { 
  UserCheck, 
  Send, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Mail, 
  MessageSquare, 
  FileText,
  ThumbsUp,
  RefreshCw,
  Copy,
  ExternalLink
} from 'lucide-react';
import { Deliverable } from '../types';

interface ApprovalsQueueProps {
  deliverables: Deliverable[];
  onOpenDetail: (deliverable: Deliverable) => void;
  onOpenNudgeModal: (deliverable: Deliverable) => void;
  onMarkApproved: (id: string) => void;
  onRequestRevisions: (id: string) => void;
}

export const ApprovalsQueue: React.FC<ApprovalsQueueProps> = ({
  deliverables,
  onOpenDetail,
  onOpenNudgeModal,
  onMarkApproved,
  onRequestRevisions
}) => {
  const awaitingApproval = deliverables.filter(
    d => d.approvalState === 'waiting_client' || d.status === 'awaiting_approval'
  );

  const approvedRecently = deliverables.filter(
    d => d.approvalState === 'approved' || (d.status === 'completed' && d.progress === 100)
  );

  return (
    <div className="space-y-4">
      
      {/* Intro banner */}
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-blue-950 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-700" />
            Client Approvals & Sign-off Radar
          </h2>
          <p className="text-xs text-blue-800/80 mt-0.5">
            Track deliverables submitted to clients, prevent inbox bottlenecks, and trigger 1-click follow-up nudges.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 bg-white rounded-lg text-xs font-bold text-blue-900 border border-blue-200 shadow-2xs">
            {awaitingApproval.length} Active Reviews
          </span>
        </div>
      </div>

      {/* Main Grid of Stalled / Waiting Reviews */}
      {awaitingApproval.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-900">Zero Client Approvals Pending</h3>
          <p className="text-xs text-slate-500 mt-1">
            All submitted work has been approved or no client feedback is currently blocking production.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {awaitingApproval.map((item) => {
            const waitDays = item.waitingClientDays || 1;
            const isStalled = waitDays >= 3;

            return (
              <div 
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top tags */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-2xs font-extrabold px-2 py-0.5 rounded bg-slate-900 text-white">
                        {item.clientName}
                      </span>
                      <span className="text-2xs font-mono text-slate-500 font-semibold">
                        {item.projectCode}
                      </span>
                    </div>

                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-bold ${
                      isStalled ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-blue-100 text-blue-800'
                    }`}>
                      <Clock className="w-3 h-3" />
                      Waiting {waitDays} day{waitDays > 1 ? 's' : ''}
                    </span>
                  </div>

                  {/* Title & category */}
                  <h3 
                    onClick={() => onOpenDetail(item)}
                    className="text-sm font-bold text-slate-900 hover:text-blue-600 cursor-pointer transition-colors"
                  >
                    {item.title}
                  </h3>
                  <p className="text-2xs text-slate-500 mt-0.5">
                    Category: <span className="font-semibold text-slate-700">{item.category}</span> • Internal Lead: <span className="font-semibold text-slate-700">{item.assigneeName}</span>
                  </p>

                  {/* Client Contact Info Card */}
                  <div className="mt-3 p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs">
                    <div className="text-3xs uppercase font-extrabold tracking-wider text-slate-400 mb-1">
                      Target Client Reviewer
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">
                          {item.clientContact.name}
                        </div>
                        <div className="text-2xs text-slate-500">
                          {item.clientContact.role}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-2xs font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                          Via {item.clientContact.preferredChannel}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Notes / Last update */}
                  {item.notes && (
                    <p className="text-2xs text-slate-600 italic mt-2 bg-slate-50/50 p-1.5 rounded">
                      "{item.notes}"
                    </p>
                  )}
                </div>

                {/* Bottom Action Strip */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenNudgeModal(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-900 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Nudge Copy</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onRequestRevisions(item.id)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                      title="Client requested revisions"
                    >
                      Revisions
                    </button>

                    <button
                      onClick={() => onMarkApproved(item.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-2xs"
                      title="Mark as signed-off by client"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Approved</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Approved recently archive */}
      {approvedRecently.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Recently Approved & Signed Off Deliverables ({approvedRecently.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {approvedRecently.map((item) => (
              <div 
                key={item.id}
                className="bg-white border border-emerald-200/80 rounded-lg p-3 flex items-center justify-between"
              >
                <div className="min-w-0 flex-1 mr-2">
                  <div className="text-2xs font-extrabold text-slate-500 truncate">{item.clientName}</div>
                  <div className="text-xs font-bold text-slate-900 truncate">{item.title}</div>
                </div>
                <span className="px-2 py-0.5 rounded text-2xs font-extrabold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Signed
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
