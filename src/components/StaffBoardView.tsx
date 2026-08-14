import React from 'react';
import { StaffMember, Deliverable } from '../types';
import { formatHumanDeadline, isDateOverdue, isDateToday } from '../utils/opsUtils';
import { Clock, AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface StaffBoardViewProps {
  staff: StaffMember[];
  deliverables: Deliverable[];
  onOpenDetail: (deliverable: Deliverable) => void;
}

export const StaffBoardView: React.FC<StaffBoardViewProps> = ({
  staff,
  deliverables,
  onOpenDetail
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900">
          Staff Workload Columns & Task Distribution
        </h2>
        <span className="text-2xs text-slate-500 font-medium">
          Horizontal workload view for team balancing
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3.5 items-start">
        {staff.map((member) => {
          const memberDeliverables = deliverables.filter(d => d.assigneeId === member.id);
          const activeTasks = memberDeliverables.filter(d => d.status !== 'completed');
          const isAtLimit = activeTasks.length >= member.capacityLimit;

          return (
            <div 
              key={member.id}
              className="bg-slate-50/80 border border-slate-200 rounded-xl p-3 flex flex-col gap-2.5"
            >
              {/* Member header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-slate-900 truncate">
                      {member.name}
                    </h3>
                    <p className="text-3xs text-slate-500 truncate">
                      {member.role.split(' ')[0]} • {member.department}
                    </p>
                  </div>
                </div>

                <span className={`px-1.5 py-0.5 rounded text-2xs font-extrabold ${
                  isAtLimit ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700'
                }`}>
                  {activeTasks.length}/{member.capacityLimit}
                </span>
              </div>

              {/* Task cards */}
              <div className="space-y-2">
                {activeTasks.length === 0 ? (
                  <div className="text-center py-6 text-3xs text-slate-400 font-medium italic">
                    Queue is clear. Available for new assignments.
                  </div>
                ) : (
                  activeTasks.map((task) => {
                    const isOverdue = isDateOverdue(task.dueDate, task.status);
                    const isToday = isDateToday(task.dueDate);

                    return (
                      <div
                        key={task.id}
                        onClick={() => onOpenDetail(task)}
                        className="bg-white border border-slate-200 hover:border-slate-300 p-2.5 rounded-lg shadow-2xs hover:shadow-xs transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-3xs font-extrabold uppercase tracking-wide text-slate-500 bg-slate-100 px-1 py-0.2 rounded truncate max-w-[100px]">
                            {task.clientName}
                          </span>
                          
                          <span className={`text-3xs font-bold px-1 py-0.2 rounded ${
                            task.priority === 'urgent' 
                              ? 'bg-rose-100 text-rose-800' 
                              : task.priority === 'high' 
                              ? 'bg-amber-100 text-amber-800' 
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {task.priority.toUpperCase()}
                          </span>
                        </div>

                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 line-clamp-2 leading-tight">
                          {task.title}
                        </h4>

                        <div className="mt-2 flex items-center justify-between text-3xs pt-1.5 border-t border-slate-100">
                          <div className={`font-semibold flex items-center gap-0.5 ${
                            isOverdue ? 'text-rose-600 font-bold' : isToday ? 'text-amber-700 font-bold' : 'text-slate-500'
                          }`}>
                            {isOverdue && <AlertTriangle className="w-2.5 h-2.5" />}
                            {isToday && <Clock className="w-2.5 h-2.5" />}
                            <span>{formatHumanDeadline(task.dueDate, task.dueTime)}</span>
                          </div>

                          <span className="font-semibold text-slate-600">
                            {task.progress}%
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
