export type UserRole = 'admin' | 'staff' | 'auditor'
export type StaffLevel = 'Junior' | 'Senior' | 'Manager' | 'Director'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  workspace_id: string
  created_at: string
  company:string
  location?:string
  avatar?:string
  staffLevel?: StaffLevel
}

export interface Document {
  id: string
  name: string
  type: 'policy' | 'procedure' | 'record' | 'form'
  uploaded_by: string
  created_at: string
  file_url: string
  workspace_id: string
  iso_section: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  companyName: string
  city: string
  state: string
  country: string
}

export interface AspectImpact {
  id: string
  activity: string
  environmental_impact: string
  risk_level: 'high' | 'medium' | 'low'
  control_measures: string
  workspace_id: string
}

export interface Task {
  id: string
  title: string
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annually'
  assigned_to: string
  due_date: string
  status: 'pending' | 'in_progress' | 'completed'
  workspace_id: string
}

export interface Incident {
  id: string
  type: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  date: string
  description: string
  photos: string[]
  status: 'reported' | 'investigating' | 'resolved'
  workspace_id: string
}

export interface Training {
  id: string
  employee_id: string
  training_name: string
  certification_date: string
  expiry_date: string
  workspace_id: string
}

export interface Audit {
  id: string
  audit_plan: string
  assigned_auditors: string[]
  schedule_date: string
  findings: string
  status: 'planned' | 'in_progress' | 'completed'
  workspace_id: string
}

export interface Communication {
  id: string
  from: string
  title: string
  content: string
  targetRoles: UserRole[]
  targetLevels: StaffLevel[]
  createdAt: Date
  priority: 'low' | 'medium' | 'high'
  recipientIds: string[]
}

export interface UserMessage {
  id: string
  communicationId: string
  userId: string
  isRead: boolean
  receivedAt: Date
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Admin',
    email: 'admin@orbgnost.com',
    role: 'admin',
    workspace_id: 'ws1',
    created_at: '2024-01-01',
    company:"AB-Bond",
    staffLevel: 'Director'
  },
  {
    id: '2',
    name: 'Sarah Staff',
    email: 'staff@orbgnost.com',
    role: 'staff',
    workspace_id: 'ws1',
    created_at: '2024-01-05',
    company:"Soft Plc",
    staffLevel: 'Senior'
  },
  {
    id: '3',
    name: 'Mike Auditor',
    email: 'auditor@orbgnost.com',
    role: 'auditor',
    workspace_id: 'ws1',
    created_at: '2024-01-10',
    company:"Soft place",
    staffLevel: 'Manager'
  },
]

// Mock Documents
export const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Environmental Policy 2024',
    type: 'policy',
    uploaded_by: '1',
    created_at: '2024-01-15',
    file_url: '/docs/policy.pdf',
    workspace_id: 'ws1',
    iso_section: '4.2',
  },
  {
    id: '2',
    name: 'Waste Management Procedure',
    type: 'procedure',
    uploaded_by: '1',
    created_at: '2024-01-20',
    file_url: '/docs/waste-procedure.pdf',
    workspace_id: 'ws1',
    iso_section: '8.1',
  },
  {
    id: '3',
    name: 'Incident Report Form',
    type: 'form',
    uploaded_by: '1',
    created_at: '2024-01-25',
    file_url: '/docs/incident-form.pdf',
    workspace_id: 'ws1',
    iso_section: '4.4',
  },
]

// Mock Aspects & Impacts
export const mockAspectImpacts: AspectImpact[] = [
  {
    id: '1',
    activity: 'Manufacturing Process A',
    environmental_impact: 'CO2 Emissions',
    risk_level: 'high',
    control_measures: 'Emissions monitoring system in place',
    workspace_id: 'ws1',
  },
  {
    id: '2',
    activity: 'Waste Disposal',
    environmental_impact: 'Soil Contamination',
    risk_level: 'medium',
    control_measures: 'Proper disposal procedures and training',
    workspace_id: 'ws1',
  },
  {
    id: '3',
    activity: 'Water Usage',
    environmental_impact: 'Resource Depletion',
    risk_level: 'low',
    control_measures: 'Water recycling system installed',
    workspace_id: 'ws1',
  },
]

// Mock Tasks
export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Monthly emissions report',
    frequency: 'monthly',
    assigned_to: '2',
    due_date: '2024-02-28',
    status: 'pending',
    workspace_id: 'ws1',
  },
  {
    id: '2',
    title: 'Staff training session',
    frequency: 'quarterly',
    assigned_to: '2',
    due_date: '2024-03-15',
    status: 'in_progress',
    workspace_id: 'ws1',
  },
  {
    id: '3',
    title: 'Equipment inspection',
    frequency: 'weekly',
    assigned_to: '2',
    due_date: '2024-02-15',
    status: 'completed',
    workspace_id: 'ws1',
  },
]

// Mock Incidents
export const mockIncidents: Incident[] = [
  {
    id: '1',
    type: 'Chemical Spill',
    severity: 'high',
    date: '2024-02-10',
    description: 'Minor chemical spill in storage area',
    photos: [],
    status: 'resolved',
    workspace_id: 'ws1',
  },
  {
    id: '2',
    type: 'Equipment Malfunction',
    severity: 'medium',
    date: '2024-02-12',
    description: 'Emissions monitor malfunction detected',
    photos: [],
    status: 'investigating',
    workspace_id: 'ws1',
  },
]

// Mock Training
export const mockTraining: Training[] = [
  {
    id: '1',
    employee_id: '2',
    training_name: 'Environmental Management Basics',
    certification_date: '2023-06-15',
    expiry_date: '2025-06-15',
    workspace_id: 'ws1',
  },
  {
    id: '2',
    employee_id: '2',
    training_name: 'ISO 14001 Certification',
    certification_date: '2023-09-20',
    expiry_date: '2026-09-20',
    workspace_id: 'ws1',
  },
]

// Mock Audits
export const mockAudits: Audit[] = [
  {
    id: '1',
    audit_plan: 'Internal Environmental Audit Q1 2024',
    assigned_auditors: ['3'],
    schedule_date: '2024-03-01',
    findings: 'No major findings. Minor documentation improvements needed.',
    status: 'completed',
    workspace_id: 'ws1',
  },
  {
    id: '2',
    audit_plan: 'Compliance Audit Q2 2024',
    assigned_auditors: ['3'],
    schedule_date: '2024-04-15',
    findings: '',
    status: 'planned',
    workspace_id: 'ws1',
  },
]

// Mock Communications
export const mockCommunications: Communication[] = [
  {
    id: '1',
    from: '1',
    title: 'New Environmental Policy Update',
    content: 'Please review the updated environmental policy effective from March 2024. All staff members are required to complete the training within 2 weeks.',
    targetRoles: ['staff', 'auditor'],
    targetLevels: ['Junior', 'Senior'],
    createdAt: new Date('2024-02-20'),
    priority: 'high',
    recipientIds: ['2'],
  },
  {
    id: '2',
    from: '1',
    title: 'Quarterly Compliance Reminder',
    content: 'Please ensure all quarterly compliance reports are submitted by the end of this month.',
    targetRoles: ['staff'],
    targetLevels: ['Senior', 'Manager'],
    createdAt: new Date('2024-02-18'),
    priority: 'medium',
    recipientIds: ['2'],
  },
]

// Mock User Messages
export const mockUserMessages: UserMessage[] = [
  {
    id: 'um1',
    communicationId: '1',
    userId: '2',
    isRead: false,
    receivedAt: new Date('2024-02-20'),
  },
  {
    id: 'um2',
    communicationId: '2',
    userId: '2',
    isRead: true,
    receivedAt: new Date('2024-02-18'),
  },
]
