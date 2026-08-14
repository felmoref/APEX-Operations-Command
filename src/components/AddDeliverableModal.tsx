import React, { useState } from 'react';
import { X, Plus, Sparkles, CheckCircle2, User, Calendar, Tag } from 'lucide-react';
import { Deliverable, DeliverableStatus, Priority, StaffMember } from '../types';
import { getTodayDateString } from '../utils/opsUtils';

interface AddDeliverableModalProps {
  isOpen: boolean;
  staff: StaffMember[];
  onClose: () => void;
  onAdd: (newDeliverable: Deliverable) => void;
}

const TEMPLATES = [
  {
    name: 'Client Retainer Sprint',
    category: 'Product Design',
    subtasks: ['Sprint kickoff & wireframing', 'High-fidelity mockups review', 'Client staging demo', 'Handoff assets export']
  },
  {
    name: 'Brand Identity Package',
    category: 'Brand Identity',
    subtasks: ['Moodboard & aesthetic direction', 'Logo vector mark exploration', 'Typography & color system', 'Brand guideline PDF compilation']
  },
  {
    name: 'Technical Implementation & API',
    category: 'Custom Engineering',
    subtasks: ['API architecture design', 'Backend endpoints implementation', 'QA & sandbox testing', 'Production rollout checklist']
  },
  {
    name: 'Strategic Audit & Growth Review',
    category: 'Strategy & Ops',
    subtasks: ['Data extraction & metric benchmarking', 'Competitor matrix analysis', 'Mitigation & opportunity roadmap', 'Executive slide deck deck presentation']
  }
];

export const AddDeliverableModal: React.FC<AddDeliverableModalProps> = ({
  isOpen,
  staff,
  onClose,
  onAdd
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('Acrobat Capital');
  const [clientTier, setClientTier] = useState<'Enterprise' | 'Key Retainer' | 'Growth' | 'Project'>('Key Retainer');
  const [category, setCategory] = useState('Product Design');
  const [assigneeId, setAssigneeId] = useState(staff[0]?.id || 'staff-1');
  const [dueDate, setDueDate] = useState(getTodayDateString());
  const [dueTime, setDueTime] = useState('5:00 PM');
  const [priority, setPriority] = useState<Priority>('high');
  const [status, setStatus] = useState<DeliverableStatus>('in_progress');
  const [clientContactName, setClientContactName] = useState('Victoria Hastings');
  const [clientContactEmail, setClientContactEmail] = useState('vhastings@client.com');
  const [subtasksText, setSubtasksText] = useState('Finalize design specifications\nClient demo review\nDeliver final asset package');
  const [notes, setNotes] = useState('');

  const handleApplyTemplate = (template: typeof TEMPLATES[0]) => {
    setCategory(template.category);
    setTitle(`${template.name} — Phase 1`);
    setSubtasksText(template.subtasks.join('\n'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const assignedStaff = staff.find(s => s.id === assigneeId) || staff[0];

    const checklistItems = subtasksText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean)
      .map((text, idx) => ({
        id: `chk-${Date.now()}-${idx}`,
        text,
        done: false
      }));

    const projectPrefix = clientName.split(' ').map(w => w[0]).join('').toUpperCase() || 'APX';
    const projectCode = `${projectPrefix}-${Math.floor(100 + Math.random() * 900)}`;

    const newDeliverable: Deliverable = {
      id: `DEL-${Date.now().toString().slice(-4)}`,
      title: title.trim(),
      clientName,
      clientTier,
      clientColor: 'blue',
      projectCode,
      category,
      assigneeId: assignedStaff.id,
      assigneeName: assignedStaff.name,
      assigneeAvatar: assignedStaff.avatar,
      assigneeRole: assignedStaff.role,
      dueDate,
      dueTime,
      priority,
      status,
      approvalState: status === 'awaiting_approval' ? 'waiting_client' : 'not_submitted',
      waitingClientDays: status === 'awaiting_approval' ? 1 : 0,
      clientContact: {
        name: clientContactName,
        role: 'Client Lead',
        email: clientContactEmail,
        company: clientName,
        preferredChannel: 'Email'
      },
      progress: 0,
      checklist: checklistItems,
      notes,
      lastUpdated: 'Just now',
      tags: [category, clientTier]
    };

    onAdd(newDeliverable);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-xl shadow-xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              New Client Deliverable
            </h3>
            <p className="text-xs text-slate-500">
              Add a tracked work stream to the operations queue
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          
          {/* Quick Presets */}
          <div>
            <span className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              Quick Workflow Presets
            </span>
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {TEMPLATES.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => handleApplyTemplate(t)}
                  className="px-2 py-1 rounded text-2xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap transition-colors"
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="text-2xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
              Deliverable Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Q3 Interactive Mobile App Prototype"
              className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>

          {/* Client & Tier */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-2xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                Client Organization
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client Name"
                className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            <div>
              <label className="text-2xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                Account Tier
              </label>
              <select
                value={clientTier}
                onChange={(e) => setClientTier(e.target.value as any)}
                className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                <option value="Enterprise">Enterprise</option>
                <option value="Key Retainer">Key Retainer</option>
                <option value="Growth">Growth</option>
                <option value="Project">Project Milestone</option>
              </select>
            </div>
          </div>

          {/* Owner, Priority, Due Date */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-2xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                Assignee Owner
              </label>
              <select
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
                className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                {staff.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.department})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-2xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                <option value="urgent">🔴 Urgent</option>
                <option value="high">🟡 High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="text-2xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>
          </div>

          {/* Subtasks (1 per line) */}
          <div>
            <label className="text-2xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
              Subtasks & Milestones (one per line)
            </label>
            <textarea
              rows={3}
              value={subtasksText}
              onChange={(e) => setSubtasksText(e.target.value)}
              className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-900 font-mono focus:outline-none focus:ring-1 focus:ring-slate-900"
              placeholder="Subtask 1&#10;Subtask 2&#10;Subtask 3"
            />
          </div>

          {/* Client Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div>
              <label className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                Client Contact Person
              </label>
              <input
                type="text"
                value={clientContactName}
                onChange={(e) => setClientContactName(e.target.value)}
                placeholder="e.g. Victoria Hastings"
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                Client Contact Email
              </label>
              <input
                type="email"
                value={clientContactEmail}
                onChange={(e) => setClientContactEmail(e.target.value)}
                placeholder="client@company.com"
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:bg-white"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-bold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-xs"
            >
              Create Deliverable
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
