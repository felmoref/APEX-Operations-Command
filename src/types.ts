export type Priority = 'urgent' | 'high' | 'medium' | 'low';

export type DeliverableStatus = 
  | 'in_progress' 
  | 'pending_review' 
  | 'awaiting_approval' 
  | 'changes_requested' 
  | 'ready_for_dispatch' 
  | 'completed' 
  | 'blocked';

export type ApprovalState = 'not_submitted' | 'waiting_client' | 'approved' | 'revision_requested';

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface ClientContact {
  name: string;
  role: string;
  email: string;
  company: string;
  preferredChannel: 'Email' | 'Slack' | 'Portal';
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  email: string;
  department: 'Design' | 'Engineering' | 'Strategy' | 'Operations' | 'Content';
  activeTasks: number;
  capacityLimit: number;
  status: 'available' | 'busy' | 'in_review';
}

export interface Deliverable {
  id: string;
  title: string;
  clientName: string;
  clientTier: 'Enterprise' | 'Key Retainer' | 'Growth' | 'Project';
  clientColor: string;
  projectCode: string;
  category: string;
  assigneeId: string;
  assigneeName: string;
  assigneeAvatar: string;
  assigneeRole: string;
  dueDate: string; // YYYY-MM-DD
  dueTime?: string;
  priority: Priority;
  status: DeliverableStatus;
  approvalState: ApprovalState;
  waitingClientDays?: number;
  clientContact: ClientContact;
  progress: number; // 0 to 100
  checklist: ChecklistItem[];
  notes: string;
  lastUpdated: string;
  tags: string[];
  blockerReason?: string;
}

export interface OpsMetric {
  id: string;
  label: string;
  value: number | string;
  subtext: string;
  trend?: string;
  status: 'danger' | 'warning' | 'normal' | 'success';
}

export type ViewMode = 'all_deliverables' | 'approvals_hub' | 'staff_queues' | 'due_today_focus';
