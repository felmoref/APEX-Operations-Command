import { Deliverable, StaffMember } from '../types';

export function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

export function isDateToday(dateStr: string): boolean {
  return dateStr === getTodayDateString();
}

export function isDateOverdue(dateStr: string, status: string): boolean {
  if (status === 'completed') return false;
  const today = getTodayDateString();
  return dateStr < today;
}

export function getDeliverableUrgency(deliverable: Deliverable): 'overdue' | 'due_today' | 'at_risk' | 'stalled_approval' | 'normal' {
  if (deliverable.status === 'completed') return 'normal';
  if (isDateOverdue(deliverable.dueDate, deliverable.status)) return 'overdue';
  if (isDateToday(deliverable.dueDate)) return 'due_today';
  if (deliverable.approvalState === 'waiting_client' && (deliverable.waitingClientDays || 0) >= 3) return 'stalled_approval';
  if (deliverable.status === 'blocked') return 'at_risk';
  return 'normal';
}

export function formatHumanDeadline(dueDate: string, dueTime?: string): string {
  const todayStr = getTodayDateString();
  const d = new Date(dueDate + 'T00:00:00');
  
  const today = new Date(todayStr + 'T00:00:00');
  const diffTime = d.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  let timeSuffix = dueTime ? ` at ${dueTime}` : '';

  if (diffDays === 0) return `Today${timeSuffix}`;
  if (diffDays === 1) return `Tomorrow${timeSuffix}`;
  if (diffDays === -1) return `Yesterday`;
  if (diffDays < -1) return `${Math.abs(diffDays)}d overdue`;
  if (diffDays <= 7) {
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    return `${dayName}, ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  }
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function generateClientNudgeCopy(deliverable: Deliverable): string {
  const contactName = deliverable.clientContact.name.split(' ')[0] || 'there';
  const waiting = deliverable.waitingClientDays || 1;

  if (deliverable.clientContact.preferredChannel === 'Slack') {
    return `Hey ${contactName}! 👋 Friendly check-in on the *${deliverable.title}* (${deliverable.projectCode}). It’s been waiting on your feedback for ~${waiting} days. Whenever you have 5 minutes to review, let us know if you're good to proceed or need any tweaks so we can stay right on schedule! 🚀`;
  }

  return `Hi ${contactName},

I hope you're having a great week.

Following up on the deliverable for "${deliverable.title}" (${deliverable.projectCode}), which we submitted for your review ${waiting > 1 ? `${waiting} days ago` : 'recently'}.

Could you take a quick look and let us know if this has your sign-off or if you have any questions? We want to make sure we keep momentum without impacting our target release dates.

Thank you!
— Apex Operations Team`;
}

export function generateDailyBriefing(deliverables: Deliverable[], staff: StaffMember[]): string {
  const dueToday = deliverables.filter(d => isDateToday(d.dueDate) && d.status !== 'completed');
  const awaitingApproval = deliverables.filter(d => d.approvalState === 'waiting_client' && d.status !== 'completed');
  const overdue = deliverables.filter(d => isDateOverdue(d.dueDate, d.status));
  const blocked = deliverables.filter(d => d.status === 'blocked');
  const inProgress = deliverables.filter(d => d.status === 'in_progress' || d.status === 'pending_review');

  const todayStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
APEX OPERATIONS COMMAND — DAILY STANDUP BRIEFING
Date: ${todayStr}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 1. DUE TODAY (${dueToday.length})
${dueToday.length === 0 ? '• None! All today deliverables cleared.' : dueToday.map(d => `• [${d.clientName}] ${d.title} (${d.assigneeName}) - Target: ${d.dueTime || 'EOD'}`).join('\n')}

⏳ 2. CLIENTS WAITING FOR APPROVAL (${awaitingApproval.length})
${awaitingApproval.length === 0 ? '• No stalled client approvals.' : awaitingApproval.map(d => `• [${d.clientName}] ${d.title} (Waiting ${d.waitingClientDays || 1}d on ${d.clientContact.name})`).join('\n')}

🚨 3. OVERDUE & BLOCKED TASKS (${overdue.length + blocked.length})
${(overdue.length === 0 && blocked.length === 0) ? '• Zero overdue or blocked items.' : [
  ...overdue.map(d => `• OVERDUE: [${d.clientName}] ${d.title} (Owner: ${d.assigneeName}, Due: ${d.dueDate})`),
  ...blocked.map(d => `• BLOCKED: [${d.clientName}] ${d.title} - "${d.blockerReason || 'External blocker'}"`)
].join('\n')}

⚡ 4. ACTIVE IN PROGRESS (${inProgress.length})
${inProgress.map(d => `• [${d.clientName}] ${d.title} -> ${d.assigneeName} (${d.progress}%)`).join('\n')}

👥 5. STAFF QUEUE SUMMARY
${staff.map(s => {
  const staffTasks = deliverables.filter(d => d.assigneeId === s.id && d.status !== 'completed');
  return `• ${s.name} (${s.role}): ${staffTasks.length}/${s.capacityLimit} active tasks [${s.status.toUpperCase()}]`;
}).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Status: Generated from Apex Operations Command Center
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
}
