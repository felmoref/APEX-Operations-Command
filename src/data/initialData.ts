import { Deliverable, StaffMember } from '../types';

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Elena Vance',
    role: 'Lead UI/UX Architect',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    email: 'elena@apexops.io',
    department: 'Design',
    activeTasks: 4,
    capacityLimit: 5,
    status: 'busy'
  },
  {
    id: 'staff-2',
    name: 'Marcus Brody',
    role: 'Full-Stack Systems Lead',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    email: 'marcus@apexops.io',
    department: 'Engineering',
    activeTasks: 3,
    capacityLimit: 4,
    status: 'available'
  },
  {
    id: 'staff-3',
    name: 'Sarah Chen',
    role: 'Brand & Creative Director',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    email: 'sarah@apexops.io',
    department: 'Design',
    activeTasks: 5,
    capacityLimit: 5,
    status: 'busy'
  },
  {
    id: 'staff-4',
    name: 'David Ross',
    role: 'Operations & RevOps Lead',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    email: 'david@apexops.io',
    department: 'Operations',
    activeTasks: 2,
    capacityLimit: 4,
    status: 'available'
  },
  {
    id: 'staff-5',
    name: 'Priya Patel',
    role: 'Content Strategist & Copy Lead',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    email: 'priya@apexops.io',
    department: 'Content',
    activeTasks: 3,
    capacityLimit: 4,
    status: 'in_review'
  }
];

// Helper to format ISO date strings for today, yesterday, tomorrow
const today = new Date();
const formatDate = (offsetDays: number = 0) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const INITIAL_DELIVERABLES: Deliverable[] = [
  {
    id: 'DEL-101',
    title: 'Q3 Product Analytics Dashboard Prototype',
    clientName: 'Acrobat Capital',
    clientTier: 'Enterprise',
    clientColor: 'emerald',
    projectCode: 'AC-702',
    category: 'Product Design',
    assigneeId: 'staff-1',
    assigneeName: 'Elena Vance',
    assigneeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    assigneeRole: 'Lead UI/UX Architect',
    dueDate: formatDate(0), // Due Today
    dueTime: '5:00 PM',
    priority: 'urgent',
    status: 'in_progress',
    approvalState: 'not_submitted',
    clientContact: {
      name: 'Victoria Hastings',
      role: 'Managing Director',
      email: 'vhastings@acrobatcap.com',
      company: 'Acrobat Capital',
      preferredChannel: 'Email'
    },
    progress: 85,
    checklist: [
      { id: 'chk-1', text: 'Finalize KPI cards interaction states', done: true },
      { id: 'chk-2', text: 'Export high-res Figma handoff package', done: true },
      { id: 'chk-3', text: 'Internal review with David', done: false },
      { id: 'chk-4', text: 'Send staging link & recorded walkthrough', done: false }
    ],
    notes: 'Client board meeting is Monday morning. Needs 5:00 PM sign-off today.',
    lastUpdated: '15 mins ago',
    tags: ['Figma', 'Interactive Prototype', 'Urgent Signoff']
  },
  {
    id: 'DEL-102',
    title: 'Brand Guideline & Typography System Package',
    clientName: 'Nexus Health',
    clientTier: 'Key Retainer',
    clientColor: 'indigo',
    projectCode: 'NX-410',
    category: 'Brand Identity',
    assigneeId: 'staff-3',
    assigneeName: 'Sarah Chen',
    assigneeAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    assigneeRole: 'Brand & Creative Director',
    dueDate: formatDate(-2), // Overdue by 2 days waiting approval
    priority: 'high',
    status: 'awaiting_approval',
    approvalState: 'waiting_client',
    waitingClientDays: 4,
    clientContact: {
      name: 'Dr. Michael Sterling',
      role: 'Chief Medical Officer & Co-Founder',
      email: 'msterling@nexushealth.org',
      company: 'Nexus Health',
      preferredChannel: 'Slack'
    },
    progress: 95,
    checklist: [
      { id: 'chk-1', text: 'Completed master 64-page brand guidelines PDF', done: true },
      { id: 'chk-2', text: 'Delivered packaging mockup suite', done: true },
      { id: 'chk-3', text: 'Sent signoff sheet to Dr. Sterling', done: true }
    ],
    notes: 'Submitted 4 days ago. Waiting for final feedback on color contrast palette.',
    lastUpdated: '4 days ago',
    tags: ['Brand Kit', 'Waiting Client', 'Stalled']
  },
  {
    id: 'DEL-103',
    title: 'Customer Onboarding Flow & Custom Webhook Engine',
    clientName: 'Veloce Mobility',
    clientTier: 'Enterprise',
    clientColor: 'cyan',
    projectCode: 'VM-884',
    category: 'Custom Engineering',
    assigneeId: 'staff-2',
    assigneeName: 'Marcus Brody',
    assigneeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    assigneeRole: 'Full-Stack Systems Lead',
    dueDate: formatDate(0), // Due Today
    dueTime: '3:00 PM',
    priority: 'urgent',
    status: 'pending_review',
    approvalState: 'not_submitted',
    clientContact: {
      name: 'Julian Vance',
      role: 'Head of Product',
      email: 'julian@velocemobility.com',
      company: 'Veloce Mobility',
      preferredChannel: 'Slack'
    },
    progress: 90,
    checklist: [
      { id: 'chk-1', text: 'Verify Stripe webhook payload handlers', done: true },
      { id: 'chk-2', text: 'Test automated onboarding email triggers', done: true },
      { id: 'chk-3', text: 'Peer code review by David Ross', done: false }
    ],
    notes: 'Integration staging tested with 100 test runs. Ready for internal QA review.',
    lastUpdated: '1 hour ago',
    tags: ['Backend', 'Stripe API', 'Review Required']
  },
  {
    id: 'DEL-104',
    title: 'Q3 Enterprise Search & Performance Audit Report',
    clientName: 'Hyperion AI',
    clientTier: 'Key Retainer',
    clientColor: 'violet',
    projectCode: 'HY-209',
    category: 'Strategy & Ops',
    assigneeId: 'staff-4',
    assigneeName: 'David Ross',
    assigneeAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    assigneeRole: 'Operations & RevOps Lead',
    dueDate: formatDate(-1), // Overdue by 1 day
    priority: 'urgent',
    status: 'blocked',
    approvalState: 'not_submitted',
    blockerReason: 'Missing Google Analytics 4 service account access credentials from Hyperion security team.',
    clientContact: {
      name: 'Arjun Mehta',
      role: 'VP Engineering',
      email: 'amehta@hyperion.ai',
      company: 'Hyperion AI',
      preferredChannel: 'Email'
    },
    progress: 60,
    checklist: [
      { id: 'chk-1', text: 'Extract Lighthouse and Core Web Vitals datasets', done: true },
      { id: 'chk-2', text: 'Obtain GA4 service account permissions', done: false },
      { id: 'chk-3', text: 'Draft executive summary & mitigation plan', done: false }
    ],
    notes: 'Blocked on client credentials. Nudge sent yesterday morning.',
    lastUpdated: '3 hours ago',
    tags: ['Audit', 'Client Blocker', 'Action Required']
  },
  {
    id: 'DEL-105',
    title: 'Investor Pitch Narrative & Keynote Slides Deck',
    clientName: 'Solaria Energy',
    clientTier: 'Growth',
    clientColor: 'amber',
    projectCode: 'SO-112',
    category: 'Content & Strategy',
    assigneeId: 'staff-5',
    assigneeName: 'Priya Patel',
    assigneeAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    assigneeRole: 'Content Strategist & Copy Lead',
    dueDate: formatDate(1), // Tomorrow
    dueTime: '12:00 PM',
    priority: 'high',
    status: 'in_progress',
    approvalState: 'not_submitted',
    clientContact: {
      name: 'Claire Beauchamp',
      role: 'Chief Executive Officer',
      email: 'claire@solariaenergy.io',
      company: 'Solaria Energy',
      preferredChannel: 'Email'
    },
    progress: 70,
    checklist: [
      { id: 'chk-1', text: 'Complete market sizing & TAM slides', done: true },
      { id: 'chk-2', text: 'Refine financial projections chart graphics', done: true },
      { id: 'chk-3', text: 'Write spoken presenter speaker notes', done: false }
    ],
    notes: 'Series A deck with 16 slides. Copy is 90% locked; Elena assisting with custom 3D icons.',
    lastUpdated: '35 mins ago',
    tags: ['Pitch Deck', 'Series A', 'High Visibility']
  },
  {
    id: 'DEL-106',
    title: 'Omnichannel E-commerce Checkout Redesign UI',
    clientName: 'Beacon Retail',
    clientTier: 'Enterprise',
    clientColor: 'rose',
    projectCode: 'BR-930',
    category: 'UI/UX Design',
    assigneeId: 'staff-1',
    assigneeName: 'Elena Vance',
    assigneeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    assigneeRole: 'Lead UI/UX Architect',
    dueDate: formatDate(2), // In 2 days
    priority: 'medium',
    status: 'awaiting_approval',
    approvalState: 'waiting_client',
    waitingClientDays: 2,
    clientContact: {
      name: 'Thomas Thorne',
      role: 'Director of Digital Experience',
      email: 't.thorne@beaconretail.com',
      company: 'Beacon Retail',
      preferredChannel: 'Slack'
    },
    progress: 80,
    checklist: [
      { id: 'chk-1', text: 'Desktop checkout wireframes & user flows', done: true },
      { id: 'chk-2', text: 'Mobile 1-tap Apple Pay flow variants', done: true },
      { id: 'chk-3', text: 'Design review with client lead', done: false }
    ],
    notes: 'Shared staging prototype link via Slack on Wednesday. Awaiting feedback from their UX director.',
    lastUpdated: '1 day ago',
    tags: ['E-Commerce', 'Mobile UX', 'Waiting Approval']
  },
  {
    id: 'DEL-107',
    title: 'Rebranding Social Media Asset Engine & Templates',
    clientName: 'Nexus Health',
    clientTier: 'Key Retainer',
    clientColor: 'indigo',
    projectCode: 'NX-415',
    category: 'Brand & Motion',
    assigneeId: 'staff-3',
    assigneeName: 'Sarah Chen',
    assigneeAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    assigneeRole: 'Brand & Creative Director',
    dueDate: formatDate(3),
    priority: 'medium',
    status: 'in_progress',
    approvalState: 'not_submitted',
    clientContact: {
      name: 'Rachel Adams',
      role: 'VP Marketing',
      email: 'radams@nexushealth.org',
      company: 'Nexus Health',
      preferredChannel: 'Email'
    },
    progress: 45,
    checklist: [
      { id: 'chk-1', text: 'Create LinkedIn banner & carousel templates', done: true },
      { id: 'chk-2', text: 'Create Instagram story animated templates in AfterEffects', done: false },
      { id: 'chk-3', text: 'Prepare Figma shared component library for client team', done: false }
    ],
    notes: 'Dependent on master typography approval from DEL-102.',
    lastUpdated: '5 hours ago',
    tags: ['Templates', 'Social Kit', 'Retainer']
  },
  {
    id: 'DEL-108',
    title: 'SOC2 Security Architecture Documentation & Audit Pack',
    clientName: 'Acrobat Capital',
    clientTier: 'Enterprise',
    clientColor: 'emerald',
    projectCode: 'AC-705',
    category: 'Operations & RevOps',
    assigneeId: 'staff-4',
    assigneeName: 'David Ross',
    assigneeAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    assigneeRole: 'Operations & RevOps Lead',
    dueDate: formatDate(-3),
    priority: 'high',
    status: 'completed',
    approvalState: 'approved',
    clientContact: {
      name: 'Victoria Hastings',
      role: 'Managing Director',
      email: 'vhastings@acrobatcap.com',
      company: 'Acrobat Capital',
      preferredChannel: 'Email'
    },
    progress: 100,
    checklist: [
      { id: 'chk-1', text: 'Complete vulnerability remediation matrix', done: true },
      { id: 'chk-2', text: 'Compile cloud vendor compliance certificates', done: true },
      { id: 'chk-3', text: 'Formal sign-off by CISO', done: true }
    ],
    notes: 'Signed off and archived. Retainer milestone successfully achieved.',
    lastUpdated: 'Yesterday',
    tags: ['Completed', 'SOC2', 'Compliance']
  }
];
