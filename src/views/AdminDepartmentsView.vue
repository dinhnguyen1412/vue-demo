<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="heading-1">Quản lý phòng ban</h1>
          <p class="text-body mt-2">Quản lý cấu trúc tổ chức và phòng ban</p>
        </div>
        <div class="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <button @click="showFilters = !showFilters" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
            </svg>
            Bộ lọc
          </button>
          <button @click="showCreateDepartment = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Thêm phòng ban
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div v-if="showFilters" class="card">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Tìm kiếm</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Tên phòng ban, mô tả..."
              class="form-input"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
            <select v-model="filters.status" class="form-input">
              <option value="">Tất cả trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="inactive">Không hoạt động</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Sắp xếp theo</label>
            <select v-model="filters.sortBy" class="form-input">
              <option value="name">Tên phòng ban</option>
              <option value="employeeCount">Số nhân viên</option>
              <option value="budget">Ngân sách</option>
              <option value="createdAt">Ngày tạo</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end mt-4 space-x-3">
          <button @click="clearFilters" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">Xóa bộ lọc</button>
          <button @click="applyFilters" class="btn btn-primary btn-sm hover:scale-105 transition-transform duration-300 ease-out">Áp dụng</button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid-modern-4">
        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-primary-100 text-primary-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng phòng ban</p>
              <p class="text-2xl font-bold text-gray-900">{{ filteredDepartments.length }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-green-100 text-green-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng nhân viên</p>
              <p class="text-2xl font-bold text-gray-900">{{ totalEmployees }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-blue-100 text-blue-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng ngân sách</p>
              <p class="text-2xl font-bold text-gray-900">{{ formatCurrency(totalBudget) }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-amber-100 text-amber-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Trung bình/người</p>
              <p class="text-2xl font-bold text-gray-900">{{ formatCurrency(averageBudgetPerEmployee) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Departments Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="dept in filteredDepartments" :key="dept.id" class="card-hover">
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ dept.name }}</h3>
              <p class="text-sm text-gray-600 mb-3">{{ dept.description }}</p>
              
              <div class="space-y-2 mb-4">
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Nhân viên:</span>
                  <span class="font-medium text-gray-900">{{ dept.employeeCount || 0 }}</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Ngân sách:</span>
                  <span class="font-medium text-gray-900">{{ formatCurrency(dept.budget || 0) }}</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Quản lý:</span>
                  <span class="font-medium text-gray-900">{{ getManagerName(dept.managerId) || 'Chưa có' }}</span>
                </div>
              </div>

              <div class="flex items-center space-x-2 mb-4">
                <span class="badge" :class="getStatusBadgeClass(dept.status)">
                  {{ getStatusDisplayName(dept.status) }}
                </span>
                <span v-if="dept.employeeCount > 0" class="badge bg-blue-100 text-blue-800">
                  {{ Math.round((dept.employeeCount / totalEmployees) * 100) }}% tổ chức
                </span>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-4 border-t border-gray-200/60">
            <div class="flex items-center space-x-2">
              <button @click="editDepartment(dept)" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
                Chỉnh sửa
              </button>
              <button @click="viewDepartmentDetails(dept)" class="btn btn-primary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                Chi tiết
              </button>
            </div>
            <button @click="deleteDepartment(dept)" class="btn btn-danger btn-sm hover:scale-105 transition-transform duration-300 ease-out">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredDepartments.length === 0" class="card text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">Không có phòng ban nào</h3>
        <p class="mt-1 text-sm text-gray-500">Bắt đầu tạo phòng ban đầu tiên để quản lý tổ chức.</p>
        <div class="mt-6">
          <button @click="showCreateDepartment = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Thêm phòng ban
          </button>
        </div>
      </div>
    </div>

    <!-- Create/Edit Department Modal -->
    <div v-if="showCreateDepartment || editingDepartment" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 transition-opacity" aria-hidden="true">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <div class="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all duration-500 ease-out sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 sm:mx-0 sm:h-10 sm:w-10">
                <svg class="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-900">
                  {{ editingDepartment ? 'Chỉnh sửa phòng ban' : 'Thêm phòng ban mới' }}
                </h3>
                <div class="mt-4 space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tên phòng ban</label>
                    <input v-model="departmentForm.name" type="text" class="form-input" placeholder="Nhập tên phòng ban">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
                    <textarea v-model="departmentForm.description" rows="3" class="form-input" placeholder="Nhập mô tả phòng ban"></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Ngân sách</label>
                    <input v-model="departmentForm.budget" type="number" class="form-input" placeholder="Nhập ngân sách">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Quản lý</label>
                    <select v-model="departmentForm.managerId" class="form-input">
                      <option value="">Chọn quản lý</option>
                      <option v-for="manager in managers" :key="manager.id" :value="manager.id">
                        {{ manager.name }}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
                    <select v-model="departmentForm.status" class="form-input">
                      <option value="active">Hoạt động</option>
                      <option value="inactive">Không hoạt động</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="saveDepartment" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
              {{ editingDepartment ? 'Cập nhật' : 'Tạo' }}
            </button>
            <button @click="closeDepartmentModal" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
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
import { formatCurrency } from '../utils/format'

// State
const showFilters = ref(false)
const showCreateDepartment = ref(false)
const editingDepartment = ref<any>(null)

const filters = ref({
  search: '',
  status: '',
  sortBy: 'name'
})

const departmentForm = ref({
  name: '',
  description: '',
  budget: 0,
  managerId: '',
  status: 'active'
})

// Mock data
const departments = ref([
  {
    id: '1',
    name: 'Kỹ thuật',
    description: 'Phòng phát triển phần mềm và công nghệ',
    budget: 500000,
    managerId: '1',
    status: 'active',
    employeeCount: 45,
    createdAt: '2023-01-01',
    updatedAt: '2023-01-01'
  },
  {
    id: '2',
    name: 'Marketing',
    description: 'Phòng tiếp thị và truyền thông',
    budget: 300000,
    managerId: '2',
    status: 'active',
    employeeCount: 25,
    createdAt: '2023-01-01',
    updatedAt: '2023-01-01'
  },
  {
    id: '3',
    name: 'Nhân sự',
    description: 'Phòng quản lý nhân sự và tuyển dụng',
    budget: 200000,
    managerId: '3',
    status: 'active',
    employeeCount: 15,
    createdAt: '2023-01-01',
    updatedAt: '2023-01-01'
  },
  {
    id: '4',
    name: 'Tài chính',
    description: 'Phòng kế toán và tài chính',
    budget: 250000,
    managerId: '4',
    status: 'active',
    employeeCount: 20,
    createdAt: '2023-01-01',
    updatedAt: '2023-01-01'
  },
  {
    id: '5',
    name: 'Kinh doanh',
    description: 'Phòng kinh doanh và bán hàng',
    budget: 400000,
    managerId: '5',
    status: 'active',
    employeeCount: 35,
    createdAt: '2023-01-01',
    updatedAt: '2023-01-01'
  }
])

const managers = ref([
  { id: '1', name: 'John Doe' },
  { id: '2', name: 'Jane Smith' },
  { id: '3', name: 'Mike Johnson' },
  { id: '4', name: 'Sarah Wilson' },
  { id: '5', name: 'David Brown' }
])

// Computed
const filteredDepartments = computed(() => {
  let filtered = departments.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(dept => 
      dept.name.toLowerCase().includes(search) ||
      dept.description.toLowerCase().includes(search)
    )
  }

  if (filters.value.status) {
    filtered = filtered.filter(dept => dept.status === filters.value.status)
  }

  // Sort
  filtered.sort((a, b) => {
    switch (filters.value.sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'employeeCount':
        return (b.employeeCount || 0) - (a.employeeCount || 0)
      case 'budget':
        return (b.budget || 0) - (a.budget || 0)
      case 'createdAt':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      default:
        return 0
    }
  })

  return filtered
})

const totalEmployees = computed(() => 
  departments.value.reduce((sum, dept) => sum + (dept.employeeCount || 0), 0)
)

const totalBudget = computed(() => 
  departments.value.reduce((sum, dept) => sum + (dept.budget || 0), 0)
)

const averageBudgetPerEmployee = computed(() => 
  totalEmployees.value > 0 ? totalBudget.value / totalEmployees.value : 0
)

// Methods
const clearFilters = () => {
  filters.value = { search: '', status: '', sortBy: 'name' }
}

const applyFilters = () => {
  // Filters are applied automatically via computed
}

const getManagerName = (managerId: string) => {
  const manager = managers.value.find(m => m.id === managerId)
  return manager?.name
}

const getStatusBadgeClass = (status: string) => {
  const classes = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getStatusDisplayName = (status: string) => {
  const names = {
    active: 'Hoạt động',
    inactive: 'Không hoạt động'
  }
  return names[status as keyof typeof names] || status
}

const editDepartment = (dept: any) => {
  editingDepartment.value = dept
  departmentForm.value = {
    name: dept.name,
    description: dept.description,
    budget: dept.budget,
    managerId: dept.managerId,
    status: dept.status
  }
}

const viewDepartmentDetails = (dept: any) => {
  // Navigate to department details page
  console.log('Viewing department:', dept.name)
}

const deleteDepartment = (dept: any) => {
  if (confirm(`Bạn có chắc muốn xóa phòng ban ${dept.name}?`)) {
    const index = departments.value.findIndex(d => d.id === dept.id)
    if (index > -1) {
      departments.value.splice(index, 1)
    }
  }
}

const saveDepartment = () => {
  if (editingDepartment.value) {
    // Update existing department
    const dept = departments.value.find(d => d.id === editingDepartment.value.id)
    if (dept) {
      Object.assign(dept, departmentForm.value)
      dept.updatedAt = new Date().toISOString().split('T')[0]
    }
  } else {
    // Create new department
    const newDepartment = {
      id: Date.now().toString(),
      ...departmentForm.value,
      employeeCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }
    departments.value.push(newDepartment)
  }
  closeDepartmentModal()
}

const closeDepartmentModal = () => {
  showCreateDepartment.value = false
  editingDepartment.value = null
  departmentForm.value = {
    name: '',
    description: '',
    budget: 0,
    managerId: '',
    status: 'active'
  }
}

onMounted(() => {
  console.log('Admin Departments view mounted')
})
</script>
