export type UserRole =
  | 'OWNER'
  | 'ADMIN'
  | 'ESTIMATOR'
  | 'PROJECT_MANAGER'
  | 'FIELD'
  | 'VIEWER'

export type LeadStatus =
  | 'NEW'
  | 'CONTACTED'
  | 'QUALIFIED'
  | 'ESTIMATE_BOOKED'
  | 'ESTIMATE_COMPLETED'
  | 'QUOTE_SENT'
  | 'FOLLOW_UP'
  | 'WON'
  | 'LOST'
  | 'CLOSED'

export type JobStatus =
  | 'LEAD'
  | 'ESTIMATING'
  | 'APPROVED'
  | 'SCHEDULED'
  | 'MATERIALS_ORDERED'
  | 'IN_PROGRESS'
  | 'ON_HOLD'
  | 'COMPLETED'
  | 'INVOICED'
  | 'PAID'
  | 'CANCELLED'

export interface Organization {
  id: string
  name: string
  legal_name?: string | null
  phone?: string | null
  email?: string | null
  website?: string | null
  city?: string | null
  province?: string | null
  timezone: string
}

export interface Lead {
  id: string
  customer_id?: string | null
  source: string
  status: LeadStatus
  service_type: string
  description?: string | null
  urgency?: string | null
  estimated_value?: number | null
  last_contacted_at?: string | null
  next_followup_at?: string | null
  created_at: string
  customer?: { first_name: string; last_name: string; phone?: string | null; email?: string | null } | null
}

export interface Task {
  id: string
  title: string
  description?: string | null
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  due_at?: string | null
}

export interface Appointment {
  id: string
  title: string
  appointment_type: string
  start_time: string
  end_time: string
  location?: string | null
  status: string
}

export interface DashboardData {
  newLeads: number
  openEstimates: number
  openJobs: number
  overdueFollowups: number
  attention: Array<{
    severity: 'HIGH' | 'MEDIUM' | 'LOW'
    title: string
    detail: string
  }>
}
