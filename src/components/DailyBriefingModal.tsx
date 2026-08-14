import React, { useState } from 'react';
import { X, Copy, Check, FileText, Send, Sparkles } from 'lucide-react';
import { Deliverable, StaffMember } from '../types';
import { generateDailyBriefing } from '../utils/opsUtils';

interface DailyBriefingModalProps {
  isOpen: boolean;
  onClose: () => void;
  deliverables: Deliverable[];
  staff: StaffMember[];
}

export const DailyBriefingModal: React.FC<DailyBriefingModalProps> = ({
  isOpen,
  onClose,
  deliverables,
  staff
}) => {
  if (!isOpen) return null;

  const [copied, setCopied] = useState(false);
  const briefingText = generateDailyBriefing(deliverables, staff);

  const handleCopy = () => {
    navigator.clipboard.writeText(briefingText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl shadow-xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-slate-900 text-white">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Daily Operations Standup Briefing
              </h3>
              <p className="text-2xs text-slate-500">
                Auto-compiled summary of today's operational status & priorities
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-3">
          <div className="flex items-center justify-between text-2xs text-slate-500 font-medium">
            <span>Formatted for Slack / Email / Standup meetings</span>
            <span>Single source of truth</span>
          </div>

          <pre className="bg-slate-950 text-slate-100 p-4 rounded-xl font-mono text-2xs sm:text-xs overflow-x-auto leading-relaxed border border-slate-800 whitespace-pre-wrap selection:bg-slate-700">
            {briefingText}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-2xs text-slate-500">
            {copied ? '✓ Briefing copied to clipboard' : 'Ready to paste into team channels'}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-xs ${
                copied 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Daily Briefing'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
