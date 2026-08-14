import React from 'react';
import { Users, User, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';
import { StaffMember, Deliverable } from '../types';

interface DailyStaffQueueProps {
  staff: StaffMember[];
  deliverables: Deliverable[];
  selectedStaffId: string | null;
  onSelectStaff: (staffId: string | null) => void;
}

export const DailyStaffQueue: React.FC<DailyStaffQueueProps> = ({
  staff,
  deliverables,
  selectedStaffId,
  onSelectStaff
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
      <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-2xs">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-slate-700" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Daily Staff Queue & Ownership Bandwidth
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {selectedStaffId && (
              <button
                onClick={() => onSelectStaff(null)}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                Clear filter (Show all staff)
              </button>
            )}
            <span className="text-2xs text-slate-500 font-medium">
              Click a team member to filter their individual queue
            </span>
          </div>
        </div>

        {/* Staff cards / selector grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {staff.map((member) => {
            const memberDeliverables = deliverables.filter(d => d.assigneeId === member.id && d.status !== 'completed');
            const hasOverdue = memberDeliverables.some(d => d.dueDate < new Date().toISOString().split('T')[0]);
            const isSelected = selectedStaffId === member.id;
            const loadRatio = memberDeliverables.length / member.capacityLimit;

            return (
              <button
                key={member.id}
                onClick={() => onSelectStaff(isSelected ? null : member.id)}
                className={`text-left p-2.5 rounded-lg border transition-all relative ${
                  isSelected 
                    ? 'bg-slate-900 text-white border-slate-900 ring-2 ring-slate-900/20 shadow-xs'
                    : 'bg-slate-50/70 border-slate-200/80 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="relative">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200"
                    />
                    <span 
                      className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 ${
                        isSelected ? 'border-slate-900' : 'border-white'
                      } ${
                        member.status === 'busy' 
                          ? 'bg-amber-500' 
                          : member.status === 'in_review' 
                          ? 'bg-blue-500' 
                          : 'bg-emerald-500'
                      }`} 
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                      {member.name}
                    </h3>
                    <p className={`text-2xs truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {member.role.split(' ')[0]} • {member.department}
                    </p>
                  </div>
                </div>

                {/* Queue status */}
                <div className="flex items-center justify-between text-2xs mb-1">
                  <span className={isSelected ? 'text-slate-300 font-medium' : 'text-slate-500 font-medium'}>
                    Queue: <strong className={isSelected ? 'text-white' : 'text-slate-900'}>{memberDeliverables.length}</strong>/{member.capacityLimit}
                  </span>
                  
                  {hasOverdue && (
                    <span className="px-1 py-0.2 rounded text-3xs font-extrabold bg-rose-500 text-white">
                      Overdue
                    </span>
                  )}
                </div>

                {/* Micro load bar */}
                <div className={`w-full rounded-full h-1 overflow-hidden ${isSelected ? 'bg-slate-800' : 'bg-slate-200'}`}>
                  <div 
                    className={`h-full rounded-full ${
                      loadRatio >= 1 
                        ? 'bg-rose-500' 
                        : loadRatio >= 0.75 
                        ? 'bg-amber-400' 
                        : 'bg-emerald-400'
                    }`}
                    style={{ width: `${Math.min(loadRatio * 100, 100)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
