import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  User, 
  Send, 
  Plus, 
  Trash2, 
  AlertTriangle, 
  Calendar, 
  Copy, 
  Check, 
  ShieldAlert,
  Edit3
} from 'lucide-react';
import { Deliverable, DeliverableStatus, Priority, StaffMember } from '../types';
import { formatHumanDeadline } from '../utils/opsUtils';

interface DeliverableDetailModalProps {
  deliverable: Deliverable | null;
  staff: StaffMember[];
  onClose: () => void;
  onSave: (updated: Deliverable) => void;
  onOpenNudgeModal: (deliverable: Deliverable) => void;
}

export const DeliverableDetailModal: React.FC<DeliverableDetailModalProps> = ({
  deliverable,
  staff,
  onClose,
  onSave,
  onOpenNudgeModal
}) => {
  if (!deliverable) return null;

  const [current, setCurrent] = useState<Deliverable>({ ...deliverable });
  const [newSubtaskText, setNewSubtaskText] = useState('');
  const [copiedStatus, setCopiedStatus] = useState(false);

  const handleToggleChecklist = (id: string) => {
    const nextChecklist = current.checklist.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    );
    const completed = nextChecklist.filter(i => i.done).length;
    const nextProgress = nextChecklist.length > 0 ? Math.round((completed / nextChecklist.length) * 100) : current.progress;
    
    const updated = {
      ...current,
      checklist: nextChecklist,
      progress: nextProgress,
      status: nextProgress === 100 ? ('completed' as DeliverableStatus) : current.status
    };
    setCurrent(updated);
    onSave(updated);
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskText.trim()) return;

    const newItem = {
      id: `chk-${Date.now()}`,
      text: newSubtaskText.trim(),
      done: false
    };

    const nextChecklist = [...current.checklist, newItem];
    const completed = nextChecklist.filter(i => i.done).length;
    const nextProgress = Math.round((completed / nextChecklist.length) * 100);

    const updated = {
      ...current,
      checklist: nextChecklist,
      progress: nextProgress
    };
    setCurrent(updated);
    onSave(updated);
    setNewSubtaskText('');
  };

  const handleDeleteSubtask = (id: string) => {
    const nextChecklist = current.checklist.filter(i => i.id !== id);
    const completed = nextChecklist.filter(i => i.done).length;
    const nextProgress = nextChecklist.length > 0 ? Math.round((completed / nextChecklist.length) * 100) : 0;

    const updated = {
      ...current,
      checklist: nextChecklist,
      progress: nextProgress
    };
    setCurrent(updated);
    onSave(updated);
  };

  const handleFieldChange = <K extends keyof Deliverable>(field: K, value: Deliverable[K]) => {
    const updated = { ...current, [field]: value };
    setCurrent(updated);
    onSave(updated);
  };

  const handleAssigneeChange = (staffId: string) => {
    const found = staff.find(s => s.id === staffId);
    if (!found) return;

    const updated: Deliverable = {
      ...current,
      assigneeId: found.id,
      assigneeName: found.name,
      assigneeAvatar: found.avatar,
      assigneeRole: found.role
    };
    setCurrent(updated);
    onSave(updated);
  };

  const handleCopyStatusUpdate = () => {
    const text = `*Deliverable Update*: [${current.clientName}] ${current.title} (${current.projectCode})\n• Status: ${current.status.replace('_', ' ').toUpperCase()}\n• Progress: ${current.progress}%\n• Owner: ${current.assigneeName}\n• Target: ${formatHumanDeadline(current.dueDate, current.dueTime)}\n• Subtasks: ${current.checklist.filter(c => c.done).length}/${current.checklist.length} completed`;
    navigator.clipboard.writeText(text);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl shadow-xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
              {current.projectCode}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {current.clientName} ({current.clientTier})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyStatusUpdate}
              className="inline-flex items-center gap-1 text-2xs font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {copiedStatus ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>{copiedStatus ? 'Copied' : 'Copy Status'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          
          {/* Title & Category */}
          <div>
            <input
              type="text"
              value={current.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              className="w-full text-base sm:text-lg font-bold text-slate-900 border-b border-transparent hover:border-slate-300 focus:border-slate-900 focus:outline-none pb-1 transition-colors"
              placeholder="Deliverable Title"
            />
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xs font-semibold text-slate-500 uppercase tracking-wider">
                Category:
              </span>
              <input
                type="text"
                value={current.category}
                onChange={(e) => handleFieldChange('category', e.target.value)}
                className="text-xs font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded focus:outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
              />
            </div>
          </div>

          {/* Quick Config Row: Status, Priority, Due Date, Owner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
            
            {/* Status */}
            <div>
              <label className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                Status
              </label>
              <select
                value={current.status}
                onChange={(e) => handleFieldChange('status', e.target.value as DeliverableStatus)}
                className="w-full text-xs font-bold bg-white border border-slate-200 text-slate-800 py-1 px-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                <option value="in_progress">In Production</option>
                <option value="pending_review">QA Review</option>
                <option value="awaiting_approval">Awaiting Client</option>
                <option value="blocked">Blocked</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                Priority
              </label>
              <select
                value={current.priority}
                onChange={(e) => handleFieldChange('priority', e.target.value as Priority)}
                className="w-full text-xs font-bold bg-white border border-slate-200 text-slate-800 py-1 px-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                Deadline
              </label>
              <input
                type="date"
                value={current.dueDate}
                onChange={(e) => handleFieldChange('dueDate', e.target.value)}
                className="w-full text-xs font-semibold bg-white border border-slate-200 text-slate-800 py-1 px-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            {/* Owner */}
            <div>
              <label className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                Assignee
              </label>
              <select
                value={current.assigneeId}
                onChange={(e) => handleAssigneeChange(e.target.value)}
                className="w-full text-xs font-bold bg-white border border-slate-200 text-slate-800 py-1 px-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                {staff.map(s => (
                  <option key={s.id} value={s.id}>{s.name.split(' ')[0]} ({s.department})</option>
                ))}
              </select>
            </div>

          </div>

          {/* If Blocked: reason alert */}
          {current.status === 'blocked' && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3">
              <label className="text-2xs font-bold text-rose-800 uppercase tracking-wide flex items-center gap-1 mb-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                Operational Blocker Explanation
              </label>
              <input
                type="text"
                value={current.blockerReason || ''}
                onChange={(e) => handleFieldChange('blockerReason', e.target.value)}
                placeholder="What is blocking this deliverable? (e.g. Waiting on GA4 access from client)"
                className="w-full text-xs bg-white border border-rose-200 text-rose-900 p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-rose-500"
              />
            </div>
          )}

          {/* Subtask Checklist */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <span>Deliverable Subtasks & Milestones</span>
                <span className="text-2xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {current.checklist.filter(c => c.done).length} / {current.checklist.length} ({current.progress}%)
                </span>
              </h4>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden mb-3">
              <div 
                className="h-full bg-slate-900 rounded-full transition-all duration-300"
                style={{ width: `${current.progress}%` }}
              />
            </div>

            {/* Checklist items */}
            <div className="space-y-1.5 mb-3">
              {current.checklist.map((item) => (
                <div 
                  key={item.id}
                  className={`flex items-center justify-between p-2 rounded-lg border transition-colors ${
                    item.done ? 'bg-emerald-50/50 border-emerald-200/60' : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <label className="flex items-center gap-2.5 flex-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => handleToggleChecklist(item.id)}
                      className="w-4 h-4 rounded text-slate-900 focus:ring-0 cursor-pointer"
                    />
                    <span className={`text-xs ${item.done ? 'line-through text-slate-400 font-medium' : 'text-slate-800 font-semibold'}`}>
                      {item.text}
                    </span>
                  </label>
                  <button
                    onClick={() => handleDeleteSubtask(item.id)}
                    className="text-slate-300 hover:text-rose-500 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add subtask form */}
            <form onSubmit={handleAddSubtask} className="flex gap-2">
              <input
                type="text"
                value={newSubtaskText}
                onChange={(e) => setNewSubtaskText(e.target.value)}
                placeholder="Add subtask or milestone item..."
                className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-bold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                Add
              </button>
            </form>
          </div>

          {/* Notes & Client Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
            {/* Notes */}
            <div>
              <label className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                Internal Operational Notes
              </label>
              <textarea
                value={current.notes}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                rows={3}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
                placeholder="Add context, staging links, or client preferences..."
              />
            </div>

            {/* Client Contact Info */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                  Client Point of Contact
                </div>
                <div className="text-xs font-bold text-slate-900">{current.clientContact.name}</div>
                <div className="text-2xs text-slate-500">{current.clientContact.role} • {current.clientContact.company}</div>
                <div className="text-2xs text-blue-600 font-medium mt-1">{current.clientContact.email}</div>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-3xs text-slate-400 font-semibold uppercase">Channel: {current.clientContact.preferredChannel}</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenNudgeModal(current);
                  }}
                  className="inline-flex items-center gap-1 text-2xs font-bold text-blue-700 hover:text-blue-900"
                >
                  <Send className="w-3 h-3" />
                  <span>Draft Nudge Copy</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-2xs text-slate-400 font-medium">
            Changes auto-save immediately to live state
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-bold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-xs"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
