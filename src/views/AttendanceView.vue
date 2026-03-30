<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Quản lý Chấm công</h1>
          <p class="mt-2 text-sm text-gray-700">Theo dõi thời gian làm việc của nhân viên</p>
        </div>
        <div class="mt-4 sm:mt-0 space-x-3">
          <button @click="showAttendanceModal = true" class="btn-primary">
            <ClockIcon class="w-4 h-4 mr-2" />
            Chấm công
          </button>
          <button @click="exportAttendance" class="btn-secondary">
            <ArrowDownTrayIcon class="w-4 h-4 mr-2" />
            Xuất báo cáo
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <UsersIcon class="w-5 h-5 text-primary-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng nhân viên</p>
              <p class="text-2xl font-semibold text-gray-900">{{ totalEmployees }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
                <CheckCircleIcon class="w-5 h-5 text-success-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Có mặt hôm nay</p>
              <p class="text-2xl font-semibold text-gray-900">{{ presentToday }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-warning-100 rounded-lg flex items-center justify-center">
                <ExclamationTriangleIcon class="w-5 h-5 text-warning-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Đi muộn</p>
              <p class="text-2xl font-semibold text-gray-900">{{ lateToday }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-danger-100 rounded-lg flex items-center justify-center">
                <XCircleIcon class="w-5 h-5 text-danger-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Vắng mặt</p>
              <p class="text-2xl font-semibold text-gray-900">{{ absentToday }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="card">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="form-label">Ngày</label>
            <input
              v-model="selectedDate"
              type="date"
              class="form-input"
            />
          </div>
          <div>
            <label class="form-label">Phòng ban</label>
            <select v-model="selectedDepartment" class="form-input">
              <option value="">Tất cả phòng ban</option>
              <option v-for="dept in departments" :key="dept.id" :value="dept.id">
                {{ dept.name }}
              </option>
            </select>
          </div>
          <div>
            <label class="form-label">Trạng thái</label>
            <select v-model="selectedStatus" class="form-input">
              <option value="">Tất cả trạng thái</option>
              <option value="present">Có mặt</option>
              <option value="absent">Vắng mặt</option>
              <option value="late">Đi muộn</option>
              <option value="half-day">Nửa ngày</option>
            </select>
          </div>
          <div class="flex items-end">
            <button @click="clearFilters" class="btn-secondary w-full">
              <XMarkIcon class="w-4 h-4 mr-2" />
              Xóa bộ lọc
            </button>
          </div>
        </div>
      </div>

      <!-- Attendance Table -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nhân viên
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phòng ban
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giờ vào
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giờ ra
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tổng giờ
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="attendance in filteredAttendance" :key="attendance.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <div class="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span class="text-sm font-medium text-primary-600">
                          {{ attendance.employee.firstName.charAt(0) }}{{ attendance.employee.lastName.charAt(0) }}
                        </span>
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ formatFullName(attendance.employee) }}</div>
                      <div class="text-sm text-gray-500">{{ attendance.employee.employeeId }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ attendance.employee.department }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ formatTime(attendance.checkIn) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ attendance.checkOut ? formatTime(attendance.checkOut) : '-' }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ attendance.totalHours ? `${attendance.totalHours}h` : '-' }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full"
                        :class="getStatusColor(attendance.status)">
                    {{ getStatusText(attendance.status) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex space-x-2">
                    <button @click="viewAttendanceDetails(attendance)" class="text-primary-600 hover:text-primary-900">
                      <EyeIcon class="w-4 h-4" />
                    </button>
                    <button @click="editAttendance(attendance)" class="text-warning-600 hover:text-warning-900">
                      <PencilIcon class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Attendance Modal -->
      <div v-if="showAttendanceModal" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
          
          <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <form @submit.prevent="handleAttendanceSubmit">
              <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div class="sm:flex sm:items-start">
                  <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
                      Chấm công
                    </h3>
                    
                    <div class="space-y-4">
                      <div>
                        <label class="form-label">Nhân viên</label>
                        <select v-model="attendanceForm.employeeId" required class="form-input">
                          <option value="">Chọn nhân viên</option>
                          <option v-for="emp in employees" :key="emp.id" :value="emp.id">
                            {{ formatFullName(emp) }} - {{ emp.employeeId }}
                          </option>
                        </select>
                      </div>
                      
                      <div>
                        <label class="form-label">Ngày</label>
                        <input
                          v-model="attendanceForm.date"
                          type="date"
                          required
                          class="form-input"
                        />
                      </div>
                      
                      <div>
                        <label class="form-label">Giờ vào</label>
                        <input
                          v-model="attendanceForm.checkIn"
                          type="time"
                          required
                          class="form-input"
                        />
                      </div>
                      
                      <div>
                        <label class="form-label">Giờ ra</label>
                        <input
                          v-model="attendanceForm.checkOut"
                          type="time"
                          class="form-input"
                        />
                      </div>
                      
                      <div>
                        <label class="form-label">Ghi chú</label>
                        <textarea
                          v-model="attendanceForm.notes"
                          rows="3"
                          class="form-input"
                          placeholder="Ghi chú (nếu có)"
                        ></textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="submit"
                  class="btn-primary sm:ml-3 sm:w-auto"
                  :disabled="isSubmitting"
                >
                  <span v-if="isSubmitting">Đang lưu...</span>
                  <span v-else>Lưu chấm công</span>
                </button>
                <button
                  type="button"
                  @click="showAttendanceModal = false"
                  class="btn-secondary sm:w-auto"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { formatFullName } from '../utils/format'
import type { Employee, Department, Attendance } from '../types'
import MainLayout from '../layouts/MainLayout.vue'
import {
  ClockIcon,
  ArrowDownTrayIcon,
  UsersIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  XMarkIcon,
  EyeIcon,
  PencilIcon
} from '@heroicons/vue/24/outline'

// State
const employees = ref<Employee[]>([])
const departments = ref<Department[]>([])
const attendance = ref<Attendance[]>([])
const showAttendanceModal = ref(false)
const isSubmitting = ref(false)
const selectedDate = ref('')
const selectedDepartment = ref('')
const selectedStatus = ref('')

const attendanceForm = ref({
  employeeId: '',
  date: '',
  checkIn: '',
  checkOut: '',
  notes: ''
})

// Computed
const filteredAttendance = computed(() => {
  let filtered = attendance.value

  if (selectedDate.value) {
    filtered = filtered.filter(a => a.date === selectedDate.value)
  }

  if (selectedDepartment.value) {
    filtered = filtered.filter(a => a.employee.department === selectedDepartment.value)
  }

  if (selectedStatus.value) {
    filtered = filtered.filter(a => a.status === selectedStatus.value)
  }

  return filtered
})

const totalEmployees = computed(() => employees.value.length)
const presentToday = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return attendance.value.filter(a => a.date === today && a.status === 'present').length
})
const lateToday = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return attendance.value.filter(a => a.date === today && a.status === 'late').length
})
const absentToday = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return totalEmployees.value - presentToday.value - lateToday.value
})

// Mock data
onMounted(() => {
  // Set default date to today
  const today = new Date().toISOString().split('T')[0]
  selectedDate.value = today
  attendanceForm.value.date = today

  // Mock employees data
  employees.value = [
    {
      id: '1',
      employeeId: '001',
      firstName: 'Nguyễn',
      lastName: 'Văn A',
      email: 'nguyenvana@company.com',
      phone: '0123456789',
      dateOfBirth: '1990-01-01',
      hireDate: '2020-01-01',
      position: 'Software Engineer',
      department: 'IT',
      salary: 25000000,
      status: 'active',
      address: { street: '', city: '', state: '', zipCode: '', country: '' },
      emergencyContact: { name: '', relationship: '', phone: '' },
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      employeeId: '002',
      firstName: 'Trần',
      lastName: 'Thị B',
      email: 'tranthib@company.com',
      phone: '0987654321',
      dateOfBirth: '1992-05-15',
      hireDate: '2021-03-01',
      position: 'HR Manager',
      department: 'HR',
      salary: 30000000,
      status: 'active',
      address: { street: '', city: '', state: '', zipCode: '', country: '' },
      emergencyContact: { name: '', relationship: '', phone: '' },
      createdAt: '2021-03-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ]

  // Mock departments data
  departments.value = [
    { id: '1', name: 'IT', description: 'Công nghệ thông tin', budget: 500000000, employeeCount: 45, createdAt: '2020-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
    { id: '2', name: 'HR', description: 'Nhân sự', budget: 200000000, employeeCount: 12, createdAt: '2020-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' }
  ]

  // Mock attendance data
  attendance.value = [
    {
      id: '1',
      employee: employees.value[0],
      date: today,
      checkIn: '08:00',
      checkOut: '17:00',
      totalHours: 8,
      status: 'present',
      notes: '',
      createdAt: '2024-12-01T00:00:00Z',
      updatedAt: '2024-12-01T00:00:00Z'
    },
    {
      id: '2',
      employee: employees.value[1],
      date: today,
      checkIn: '08:30',
      checkOut: '17:30',
      totalHours: 8,
      status: 'late',
      notes: 'Đi muộn 30 phút',
      createdAt: '2024-12-01T00:00:00Z',
      updatedAt: '2024-12-01T00:00:00Z'
    }
  ]
})

// Methods
const clearFilters = () => {
  selectedDate.value = new Date().toISOString().split('T')[0]
  selectedDepartment.value = ''
  selectedStatus.value = ''
}

const handleAttendanceSubmit = async () => {
  isSubmitting.value = true
  
  try {
    // TODO: Implement attendance API
    console.log('Saving attendance:', attendanceForm.value)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // TODO: Update attendance data
    showAttendanceModal.value = false
  } catch (error) {
    console.error('Error saving attendance:', error)
  } finally {
    isSubmitting.value = false
  }
}

const exportAttendance = () => {
  // TODO: Implement export functionality
  console.log('Exporting attendance data')
}

const viewAttendanceDetails = (att: Attendance) => {
  // TODO: Implement view attendance details
  console.log('View attendance details:', att)
}

const editAttendance = (att: Attendance) => {
  // TODO: Implement edit attendance
  console.log('Edit attendance:', att)
}

const formatTime = (time: string) => {
  return time
}

const getStatusColor = (status: string) => {
  const colors = {
    present: 'bg-success-100 text-success-800',
    absent: 'bg-danger-100 text-danger-800',
    late: 'bg-warning-100 text-warning-800',
    'half-day': 'bg-info-100 text-info-800'
  }
  return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
}

const getStatusText = (status: string) => {
  const texts = {
    present: 'Có mặt',
    absent: 'Vắng mặt',
    late: 'Đi muộn',
    'half-day': 'Nửa ngày'
  }
  return texts[status as keyof typeof texts] || status
}
</script> 