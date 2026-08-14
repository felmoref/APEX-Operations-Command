import React, { useState } from 'react';
import { 
  AlertCircle, 
  Send, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  ExternalLink,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { Deliverable } from '../types';
import { isDateOverdue, isDateToday } from '../utils/opsUtils';

interface AttentionRadarProps {
  deliverables: Deliverable[];
  onOpenDetail: (deliverable: Deliverable) => void;
  onOpenNudgeModal: (deliverable: Deliverable) => void;
  onQuickResolveBlocker: (id: string) => void;
}

export const AttentionRadar: React.FC<AttentionRadarProps> = ({
  deliverables,
  onOpenDetail,
  onOpenNudgeModal,
  onQuickResolveBlocker
}) => {
  const [collapsed, setCollapsed] = useState(false);

  // Items needing attention
  const attentionItems = deliverables.filter(d => {
    if (d.status === 'completed') return false;
    const isOverdue = isDateOverdue(d.dueDate, d.status);
    const isStalledApproval = d.approvalState === 'waiting_client' && (d.waitingClientDays || 0) >= 2;
    const isBlocked = d.status === 'blocked';
    const isUrgentToday = isDateToday(d.dueDate) && d.progress < 100;
    return isOverdue || isStalledApproval || isBlocked || isUrgentToday;
  });

  if (attentionItems.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
      <div className="bg-amber-500/5 border border-amber-500/30 rounded-xl p-3.5 sm:p-4">
        
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-md bg-amber-500 text-white">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                Attention Radar — Immediate Operational Actions Required
                <span className="px-1.5 py-0.5 rounded-full text-2xs bg-amber-200 text-amber-900 font-extrabold">
                  {attentionItems.length}
                </span>
              </h2>
            </div>
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-xs font-semibold text-amber-800 hover:text-amber-950 underline cursor-pointer"
          >
            {collapsed ? 'Expand radar' : 'Hide'}
          </button>
        </div>

        {!collapsed && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-3">
            {attentionItems.slice(0, 3).map((item) => {
              const isOverdue = isDateOverdue(item.dueDate, item.status);
              const isStalled = item.approvalState === 'waiting_client';
              const isBlocked = item.status === 'blocked';

              return (
                <div
                  key={item.id}
                  className="bg-white border border-amber-200 rounded-lg p-3 shadow-2xs hover:border-amber-300 transition-all flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-2xs font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                        {item.clientName}
                      </span>
                      {isBlocked && (
                        <span className="text-2xs font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 flex items-center gap-1">
                          <ShieldAlert className="w-3 h-3" /> Blocked
                        </span>
                      )}
                      {isStalled && (
                        <span className="text-2xs font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Waiting {item.waitingClientDays}d
                        </span>
                      )}
                      {isOverdue && !isBlocked && !isStalled && (
                        <span className="text-2xs font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                          Overdue
                        </span>
                      )}
                    </div>

                    <h3 
                      onClick={() => onOpenDetail(item)}
                      className="text-xs font-bold text-slate-900 line-clamp-1 hover:text-blue-600 cursor-pointer"
                    >
                      {item.title}
                    </h3>

                    <p className="text-2xs text-slate-500 mt-0.5">
                      {isBlocked ? (
                        <span className="text-rose-700 font-medium line-clamp-1">
                          {item.blockerReason}
                        </span>
                      ) : isStalled ? (
                        <span>Awaiting sign-off from <strong>{item.clientContact.name}</strong></span>
                      ) : (
                        <span>Owner: <strong>{item.assigneeName}</strong></span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 gap-1">
                    {isStalled ? (
                      <button
                        onClick={() => onOpenNudgeModal(item)}
                        className="inline-flex items-center gap-1 text-2xs font-bold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded transition-colors"
                      >
                        <Send className="w-3 h-3" />
                        <span>Send Client Nudge</span>
                      </button>
                    ) : isBlocked ? (
                      <button
                        onClick={() => onQuickResolveBlocker(item.id)}
                        className="inline-flex items-center gap-1 text-2xs font-bold text-rose-700 hover:text-rose-900 bg-rose-50 hover:bg-rose-100 px-2 py-1 rounded transition-colors"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Resolve Blocker</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onOpenDetail(item)}
                        className="inline-flex items-center gap-1 text-2xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded transition-colors"
                      >
                        <span>Review Progress</span>
                      </button>
                    )}

                    <button
                      onClick={() => onOpenDetail(item)}
                      className="text-2xs text-slate-400 hover:text-slate-600 flex items-center"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
