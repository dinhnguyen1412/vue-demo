<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Quản lý Nghỉ phép</h1>
          <p class="mt-2 text-sm text-gray-700">Quản lý đơn xin nghỉ phép của nhân viên</p>
        </div>
        <div class="mt-4 sm:mt-0">
          <button @click="showLeaveForm = true" class="btn-primary">
            <PlusIcon class="w-4 h-4 mr-2" />
            Tạo đơn nghỉ phép
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <ClockIcon class="h-8 w-8 text-blue-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Đang chờ duyệt</p>
              <p class="text-2xl font-semibold text-gray-900">{{ stats.pending }}</p>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <CheckCircleIcon class="h-8 w-8 text-green-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Đã duyệt</p>
              <p class="text-2xl font-semibold text-gray-900">{{ stats.approved }}</p>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <XCircleIcon class="h-8 w-8 text-red-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Từ chối</p>
              <p class="text-2xl font-semibold text-gray-900">{{ stats.rejected }}</p>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <CalendarIcon class="h-8 w-8 text-purple-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Tổng ngày nghỉ</p>
              <p class="text-2xl font-semibold text-gray-900">{{ stats.totalDays }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="card">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="form-label">Tìm kiếm</label>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Tên nhân viên, lý do..."
              class="form-input"
            />
          </div>
          <div>
            <label class="form-label">Trạng thái</label>
            <select v-model="selectedStatus" class="form-input">
              <option value="">Tất cả trạng thái</option>
              <option value="pending">Đang chờ duyệt</option>
              <option value="approved">Đã duyệt</option>
              <option value="rejected">Từ chối</option>
            </select>
          </div>
          <div>
            <label class="form-label">Loại nghỉ phép</label>
            <select v-model="selectedLeaveType" class="form-input">
              <option value="">Tất cả loại</option>
              <option value="annual">Nghỉ phép năm</option>
              <option value="sick">Nghỉ ốm</option>
              <option value="personal">Nghỉ cá nhân</option>
              <option value="maternity">Nghỉ thai sản</option>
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

      <!-- Leaves Table -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nhân viên
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Loại nghỉ phép
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày bắt đầu
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày kết thúc
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Số ngày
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
              <tr v-for="leave in filteredLeaves" :key="leave.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <div v-if="leave.employee.avatar" class="h-10 w-10 rounded-full">
                        <img :src="leave.employee.avatar" :alt="leave.employee.name" class="h-10 w-10 rounded-full" />
                      </div>
                      <div v-else class="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span class="text-sm font-medium text-primary-600">
                          {{ leave.employee.name.charAt(0).toUpperCase() }}
                        </span>
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ leave.employee.name }}</div>
                      <div class="text-sm text-gray-500">{{ leave.employee.department }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                        :class="getLeaveTypeClass(leave.type)">
                    {{ getLeaveTypeLabel(leave.type) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ formatDate(leave.startDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ formatDate(leave.endDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ leave.days }} ngày
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                        :class="getStatusClass(leave.status)">
                    {{ getStatusLabel(leave.status) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex space-x-2">
                    <button v-if="leave.status === 'pending'" @click="approveLeave(leave.id)" 
                            class="text-green-600 hover:text-green-900">
                      <CheckIcon class="w-4 h-4" />
                    </button>
                    <button v-if="leave.status === 'pending'" @click="rejectLeave(leave.id)" 
                            class="text-red-600 hover:text-red-900">
                      <XMarkIcon class="w-4 h-4" />
                    </button>
                    <button @click="viewLeaveDetails(leave.id)" class="text-blue-600 hover:text-blue-900">
                      <EyeIcon class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Leave Form Modal -->
    <div v-if="showLeaveForm" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 transition-opacity" aria-hidden="true">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        
        <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Tạo đơn nghỉ phép</h3>
                <form @submit.prevent="submitLeaveForm" class="space-y-4">
                  <div>
                    <label class="form-label">Nhân viên</label>
                    <select v-model="leaveForm.employeeId" class="form-input" required>
                      <option value="">Chọn nhân viên</option>
                      <option v-for="emp in employees" :key="emp.id" :value="emp.id">
                        {{ emp.name }}
                      </option>
                    </select>
                  </div>
                  
                  <div>
                    <label class="form-label">Loại nghỉ phép</label>
                    <select v-model="leaveForm.type" class="form-input" required>
                      <option value="">Chọn loại nghỉ phép</option>
                      <option value="annual">Nghỉ phép năm</option>
                      <option value="sick">Nghỉ ốm</option>
                      <option value="personal">Nghỉ cá nhân</option>
                      <option value="maternity">Nghỉ thai sản</option>
                    </select>
                  </div>
                  
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="form-label">Ngày bắt đầu</label>
                      <input v-model="leaveForm.startDate" type="date" class="form-input" required />
                    </div>
                    <div>
                      <label class="form-label">Ngày kết thúc</label>
                      <input v-model="leaveForm.endDate" type="date" class="form-input" required />
                    </div>
                  </div>
                  
                  <div>
                    <label class="form-label">Lý do</label>
                    <textarea v-model="leaveForm.reason" rows="3" class="form-input" required></textarea>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="submitLeaveForm" class="btn-primary sm:ml-3 sm:w-auto">
              Tạo đơn
            </button>
            <button @click="showLeaveForm = false" class="btn-secondary sm:w-auto">
              Hủy
            </button>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import MainLayout from '../layouts/MainLayout.vue'
import {
  PlusIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  CalendarIcon,
  CheckIcon,
  XMarkIcon,
  EyeIcon
} from '@heroicons/vue/24/outline'

// Mock data
const leaves = ref([
  {
    id: 1,
    employee: { name: 'Nguyễn Văn A', department: 'IT', avatar: null },
    type: 'annual',
    startDate: '2024-08-15',
    endDate: '2024-08-17',
    days: 3,
    status: 'pending',
    reason: 'Nghỉ phép gia đình'
  },
  {
    id: 2,
    employee: { name: 'Trần Thị B', department: 'HR', avatar: null },
    type: 'sick',
    startDate: '2024-08-10',
    endDate: '2024-08-12',
    days: 3,
    status: 'approved',
    reason: 'Nghỉ ốm'
  },
  {
    id: 3,
    employee: { name: 'Lê Văn C', department: 'Sales', avatar: null },
    type: 'personal',
    startDate: '2024-08-20',
    endDate: '2024-08-20',
    days: 1,
    status: 'rejected',
    reason: 'Việc cá nhân'
  }
])

const employees = ref([
  { id: 1, name: 'Nguyễn Văn A', department: 'IT' },
  { id: 2, name: 'Trần Thị B', department: 'HR' },
  { id: 3, name: 'Lê Văn C', department: 'Sales' }
])

const stats = computed(() => ({
  pending: leaves.value.filter(l => l.status === 'pending').length,
  approved: leaves.value.filter(l => l.status === 'approved').length,
  rejected: leaves.value.filter(l => l.status === 'rejected').length,
  totalDays: leaves.value.reduce((sum, l) => sum + l.days, 0)
}))

const searchQuery = ref('')
const selectedStatus = ref('')
const selectedLeaveType = ref('')
const showLeaveForm = ref(false)

const leaveForm = ref({
  employeeId: '',
  type: '',
  startDate: '',
  endDate: '',
  reason: ''
})

const filteredLeaves = computed(() => {
  return leaves.value.filter(leave => {
    const matchesSearch = !searchQuery.value || 
      leave.employee.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      leave.reason.toLowerCase().includes(searchQuery.value.toLowerCase())
    
    const matchesStatus = !selectedStatus.value || leave.status === selectedStatus.value
    const matchesType = !selectedLeaveType.value || leave.type === selectedLeaveType.value
    
    return matchesSearch && matchesStatus && matchesType
  })
})

const getLeaveTypeLabel = (type: string) => {
  const types = {
    annual: 'Nghỉ phép năm',
    sick: 'Nghỉ ốm',
    personal: 'Nghỉ cá nhân',
    maternity: 'Nghỉ thai sản'
  }
  return types[type as keyof typeof types] || type
}

const getLeaveTypeClass = (type: string) => {
  const classes = {
    annual: 'bg-blue-100 text-blue-800',
    sick: 'bg-red-100 text-red-800',
    personal: 'bg-yellow-100 text-yellow-800',
    maternity: 'bg-purple-100 text-purple-800'
  }
  return classes[type as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getStatusLabel = (status: string) => {
  const statuses = {
    pending: 'Đang chờ duyệt',
    approved: 'Đã duyệt',
    rejected: 'Từ chối'
  }
  return statuses[status as keyof typeof statuses] || status
}

const getStatusClass = (status: string) => {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('vi-VN')
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedStatus.value = ''
  selectedLeaveType.value = ''
}

const approveLeave = (id: number) => {
  const leave = leaves.value.find(l => l.id === id)
  if (leave) {
    leave.status = 'approved'
  }
}

const rejectLeave = (id: number) => {
  const leave = leaves.value.find(l => l.id === id)
  if (leave) {
    leave.status = 'rejected'
  }
}

const viewLeaveDetails = (id: number) => {
  // TODO: Implement view details
  console.log('View leave details:', id)
}

const submitLeaveForm = () => {
  // TODO: Implement submit form
  console.log('Submit leave form:', leaveForm.value)
  showLeaveForm.value = false
}
</script> 