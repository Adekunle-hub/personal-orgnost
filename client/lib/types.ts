import { AspectImpact } from "@/lib/mock-data";
export interface UploadedFile {
  file: File;
  id: string;
  progress: number;
  status: "pending" | "uploading" | "success" | "error";
  error?: string;
  documentType?: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  iso_section: string;
  created_at: string;
  size?: number;
}

export interface AddAspectsAndImpactProps {
  onClose: () => void;
  onSave: (newAspect: any) => void;
  initialData?: AspectImpact | null;
}

export interface Task {
  id: string;
  title: string;
  status: string;
  frequency: string;
  due_date: string;
}

export interface AddTaskProps {
  onClose: () => void;
  onSave: (task: any) => void;
  initialData?: Task | null;
}

export interface FormState {
  type: string;
  description: string;
  severity: string;
  status: "reported" | "investigating" | "resolved";
  date: string;
  photos: File[];
}

export interface AddUserFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: {
    name: string;
    email: string;
    role: string;
    password: string;
  }) => void;
}

export enum Role {
  ADMIN = "ADMIN",
  STAFF = "STAFF",
  AUDITOR = "AUDITOR",
  USER = "USER",
}

export interface Company {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  password: string;
  company: Company;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  companyName: string;
  country: string;
  state: string;
  city: string;
}

export type StaffLevel = 'Junior' | 'Senior' | 'Manager' | 'Director';

export interface Communication {
  id: string;
  from: string;
  title: string;
  content: string;
  targetRoles: UserRole[];
  targetLevels: StaffLevel[];
  createdAt: Date;
  priority: 'low' | 'medium' | 'high';
  recipientIds: string[];
}

export interface UserMessage {
  id: string;
  communicationId: string;
  userId: string;
  isRead: boolean;
  receivedAt: Date;
}
