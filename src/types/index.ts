// Employee types
export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  hireDate: string;
  position: string;
  departmentId: string; // Changed from department to departmentId
  salary: number;
  status: 'active' | 'inactive' | 'terminated' | 'on_leave'; // Added on_leave
  employmentType: 'full-time' | 'part-time' | 'contract' | 'intern'; // Added employmentType
  managerId?: string;
  avatar?: string;
  address?: Address; // Made optional
  emergencyContact?: EmergencyContact; // Made optional
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

// Department types
export interface Department {
  id: string;
  name: string;
  description: string;
  managerId?: string;
  managerName?: string;
  budget: number;
  employeeCount?: number; // Made optional
  createdAt?: string; // Made optional
  updatedAt?: string; // Made optional
}

// Position types
export interface Position {
  id: string;
  title: string;
  description: string;
  departmentId: string;
  baseSalary: number;
  requirements: string[];
  createdAt: string;
  updatedAt: string;
}

// Salary types
export interface Salary {
  id: string;
  employee: Employee;
  baseSalary: number;
  bonus: number;
  deductions: number;
  netSalary: number;
  month: string;
  year: number;
  status: 'pending' | 'paid' | 'cancelled';
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Allowance {
  id: string;
  name: string;
  amount: number;
  type: 'fixed' | 'percentage';
}

export interface Deduction {
  id: string;
  name: string;
  amount: number;
  type: 'fixed' | 'percentage';
}

// Attendance types
export interface Attendance {
  id: string;
  employee: Employee;
  date: string;
  checkIn: string;
  checkOut?: string;
  totalHours?: number;
  status: 'present' | 'absent' | 'late' | 'half-day';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Leave types
export interface Leave {
  id: string;
  employeeId: string;
  type: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// User types for authentication
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'hr' | 'employee';
  fullName: string;
  avatar: string | null;
  permissions: string[];
  createdAt?: string;
  updatedAt?: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
} 