import type { Employee, Salary, Attendance } from '../types'

// Format currency
export const formatCurrency = (amount: number, currency = 'VND'): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Format date
export const formatDate = (date: string | Date): string => {
  const d = new Date(date)
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d)
}

// Format date short
export const formatDateShort = (date: string | Date): string => {
  const d = new Date(date)
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d)
}

// Format time
export const formatTime = (time: string | Date): string => {
  const d = new Date(time)
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

// Format full name
export const formatFullName = (employee: Employee): string => {
  return `${employee.lastName} ${employee.firstName}`
}

// Format employee ID
export const formatEmployeeId = (id: string): string => {
  return `NV${id.padStart(6, '0')}`
}

// Format phone number
export const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`
  }
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`
  }
  return phone
}

// Calculate age from date of birth
export const calculateAge = (dateOfBirth: string): number => {
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}

// Calculate years of service
export const calculateYearsOfService = (hireDate: string): number => {
  const today = new Date()
  const hire = new Date(hireDate)
  let years = today.getFullYear() - hire.getFullYear()
  const monthDiff = today.getMonth() - hire.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < hire.getDate())) {
    years--
  }
  
  return years
}

// Format salary status
export const formatSalaryStatus = (status: Salary['status']): string => {
  const statusMap = {
    pending: 'Chờ xử lý',
    paid: 'Đã thanh toán',
    cancelled: 'Đã hủy'
  }
  return statusMap[status] || status
}

// Format attendance status
export const formatAttendanceStatus = (status: Attendance['status']): string => {
  const statusMap = {
    present: 'Có mặt',
    absent: 'Vắng mặt',
    late: 'Đi muộn',
    'half-day': 'Nửa ngày'
  }
  return statusMap[status] || status
}

// Format department name
export const formatDepartmentName = (name: string): string => {
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
}

// Format position title
export const formatPositionTitle = (title: string): string => {
  return title.charAt(0).toUpperCase() + title.slice(1).toLowerCase()
} 