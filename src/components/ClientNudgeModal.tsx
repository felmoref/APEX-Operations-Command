import React, { useState } from 'react';
import { X, Copy, Check, Send, Mail, MessageSquare, ExternalLink } from 'lucide-react';
import { Deliverable } from '../types';
import { generateClientNudgeCopy } from '../utils/opsUtils';

interface ClientNudgeModalProps {
  deliverable: Deliverable | null;
  onClose: () => void;
  onMarkFollowedUp?: (id: string) => void;
}

export const ClientNudgeModal: React.FC<ClientNudgeModalProps> = ({
  deliverable,
  onClose,
  onMarkFollowedUp
}) => {
  if (!deliverable) return null;

  const [channel, setChannel] = useState<'Slack' | 'Email'>(
    deliverable.clientContact.preferredChannel === 'Slack' ? 'Slack' : 'Email'
  );
  const [copied, setCopied] = useState(false);

  // Generate nudge text based on selected channel
  const customDeliverable = {
    ...deliverable,
    clientContact: {
      ...deliverable.clientContact,
      preferredChannel: channel
    }
  };
  const messageText = generateClientNudgeCopy(customDeliverable);

  const handleCopy = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    if (onMarkFollowedUp) {
      onMarkFollowedUp(deliverable.id);
    }
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMailto = () => {
    const subject = encodeURIComponent(`Follow-up: ${deliverable.title} (${deliverable.projectCode})`);
    const body = encodeURIComponent(messageText);
    window.location.href = `mailto:${deliverable.clientContact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg shadow-xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-600 text-white">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Draft Client Follow-up Nudge
              </h3>
              <p className="text-2xs text-slate-500">
                Prevent stalled sign-offs without awkward email drafting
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

        {/* Body */}
        <div className="p-5 space-y-4 overflow-y-auto">
          
          {/* Target recipient info */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between">
            <div>
              <div className="text-3xs font-extrabold uppercase tracking-wider text-slate-400">
                Recipient
              </div>
              <div className="text-xs font-bold text-slate-900">
                {deliverable.clientContact.name} ({deliverable.clientName})
              </div>
              <div className="text-2xs text-slate-500">
                {deliverable.clientContact.email}
              </div>
            </div>

            <div className="text-right">
              <span className="text-2xs font-extrabold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                Waiting {deliverable.waitingClientDays || 1} days
              </span>
            </div>
          </div>

          {/* Channel selector */}
          <div className="flex items-center gap-2">
            <span className="text-2xs font-bold uppercase tracking-wider text-slate-500">Format:</span>
            <button
              type="button"
              onClick={() => setChannel('Slack')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                channel === 'Slack' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Slack / DM</span>
            </button>
            <button
              type="button"
              onClick={() => setChannel('Email')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                channel === 'Email' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </button>
          </div>

          {/* Generated message */}
          <div>
            <label className="text-3xs font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
              Ready-to-Send Message Copy
            </label>
            <textarea
              readOnly
              value={messageText}
              rows={channel === 'Email' ? 7 : 4}
              className="w-full text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none"
            />
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          {channel === 'Email' ? (
            <button
              type="button"
              onClick={handleMailto}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Mail App</span>
            </button>
          ) : <div />}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-xs ${
                copied 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Follow-up Message'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
