<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="heading-1">Quản lý bộ phận</h1>
          <p class="text-body mt-2">Quản lý các bộ phận trong từng phòng ban</p>
        </div>
        <div class="mt-4 sm:mt-0">
          <button @click="showCreateDivision = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Thêm bộ phận
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="card">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1">
            <input
              v-model="filters.search"
              type="text"
              placeholder="Tìm kiếm bộ phận..."
              class="form-input w-full"
            >
          </div>
          <div class="flex gap-2">
            <select v-model="filters.departmentId" class="form-input">
              <option value="">Tất cả phòng ban</option>
              <option v-for="dept in departments" :key="dept.id" :value="dept.id">
                {{ dept.name }}
              </option>
            </select>
            <select v-model="filters.status" class="form-input">
              <option value="">Tất cả trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="inactive">Không hoạt động</option>
            </select>
            <button @click="clearFilters" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid-modern-4">
        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-primary-100 text-primary-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng bộ phận</p>
              <p class="text-2xl font-bold text-gray-900">{{ filteredDivisions.length }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-green-100 text-green-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Đang hoạt động</p>
              <p class="text-2xl font-bold text-gray-900">{{ activeDivisionsCount }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-blue-100 text-blue-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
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
            <div class="p-3 rounded-xl bg-orange-100 text-orange-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Phòng ban</p>
              <p class="text-2xl font-bold text-gray-900">{{ departments.length }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Divisions Table -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="table-modern">
            <thead>
              <tr>
                <th>Tên bộ phận</th>
                <th>Phòng ban</th>
                <th>Quản lý</th>
                <th>Số nhân viên</th>
                <th>Trạng thái</th>
                <th>Ngày tạo</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="division in paginatedDivisions" :key="division.id" class="hover:bg-gray-50/80 transition-colors duration-300 ease-out">
                <td>
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                      <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <div class="font-medium text-gray-900">{{ division.name }}</div>
                      <div class="text-sm text-gray-500">{{ division.description }}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="badge bg-blue-100 text-blue-800">
                    {{ getDepartmentName(division.departmentId) }}
                  </span>
                </td>
                <td>
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-2">
                      <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                      </svg>
                    </div>
                    <span class="text-sm text-gray-900">{{ division.managerName || 'Chưa có' }}</span>
                  </div>
                </td>
                <td>
                  <span class="text-sm text-gray-900 font-medium">{{ division.employeeCount }}</span>
                </td>
                <td>
                  <span :class="getStatusBadgeClass(division.status)">
                    {{ getStatusText(division.status) }}
                  </span>
                </td>
                <td>
                  <span class="text-sm text-gray-500">{{ formatDate(division.createdAt) }}</span>
                </td>
                <td>
                  <div class="flex items-center space-x-2">
                    <button @click="editDivision(division)" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                    </button>
                    <button @click="viewDivisionDetails(division)" class="btn btn-primary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    </button>
                    <button @click="deleteDivision(division)" class="btn btn-danger btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="flex items-center justify-between px-6 py-3 border-t border-gray-200/60">
          <div class="text-sm text-gray-700">
            Hiển thị {{ (currentPage - 1) * itemsPerPage + 1 }} đến {{ Math.min(currentPage * itemsPerPage, filteredDivisions.length) }} trong {{ filteredDivisions.length }} kết quả
          </div>
          <div class="flex items-center space-x-2">
            <button 
              @click="currentPage--" 
              :disabled="currentPage === 1"
              class="btn btn-secondary btn-sm disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform duration-300 ease-out"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <span class="text-sm text-gray-700">
              Trang {{ currentPage }} / {{ totalPages }}
            </span>
            <button 
              @click="currentPage++" 
              :disabled="currentPage === totalPages"
              class="btn btn-secondary btn-sm disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform duration-300 ease-out"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredDivisions.length === 0" class="card text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">Không có bộ phận nào</h3>
        <p class="mt-1 text-sm text-gray-500">Bắt đầu tạo bộ phận đầu tiên để quản lý tổ chức.</p>
        <div class="mt-6">
          <button @click="showCreateDivision = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Thêm bộ phận
          </button>
        </div>
      </div>
    </div>

    <!-- Create/Edit Division Modal -->
    <div v-if="showCreateDivision || editingDivision" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 transition-opacity" aria-hidden="true">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <div class="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all duration-500 ease-out sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 sm:mx-0 sm:h-10 sm:w-10">
                <svg class="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-900">
                  {{ editingDivision ? 'Chỉnh sửa bộ phận' : 'Thêm bộ phận mới' }}
                </h3>
                <div class="mt-4 space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tên bộ phận</label>
                    <input v-model="divisionForm.name" type="text" class="form-input" placeholder="Nhập tên bộ phận">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Phòng ban</label>
                    <select v-model="divisionForm.departmentId" class="form-input">
                      <option value="">Chọn phòng ban</option>
                      <option v-for="dept in departments" :key="dept.id" :value="dept.id">
                        {{ dept.name }}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Quản lý</label>
                    <select v-model="divisionForm.managerId" class="form-input">
                      <option value="">Chọn quản lý</option>
                      <option v-for="manager in availableManagers" :key="manager.id" :value="manager.id">
                        {{ manager.name }}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
                    <textarea v-model="divisionForm.description" rows="3" class="form-input" placeholder="Nhập mô tả bộ phận"></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
                    <select v-model="divisionForm.status" class="form-input">
                      <option value="active">Hoạt động</option>
                      <option value="inactive">Không hoạt động</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="saveDivision" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
              {{ editingDivision ? 'Cập nhật' : 'Tạo' }}
            </button>
            <button @click="closeDivisionModal" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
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

// State
const showCreateDivision = ref(false)
const editingDivision = ref<any>(null)
const currentPage = ref(1)
const itemsPerPage = 10

const filters = ref({
  search: '',
  departmentId: '',
  status: ''
})

const divisionForm = ref({
  name: '',
  departmentId: '',
  managerId: '',
  description: '',
  status: 'active'
})

// Mock data
const departments = ref([
  {
    id: '1',
    name: 'Kỹ thuật',
    description: 'Phòng phát triển phần mềm và công nghệ'
  },
  {
    id: '2',
    name: 'Marketing',
    description: 'Phòng tiếp thị và truyền thông'
  },
  {
    id: '3',
    name: 'Nhân sự',
    description: 'Phòng quản lý nhân sự và tuyển dụng'
  },
  {
    id: '4',
    name: 'Tài chính',
    description: 'Phòng kế toán và tài chính'
  },
  {
    id: '5',
    name: 'Kinh doanh',
    description: 'Phòng kinh doanh và bán hàng'
  }
])

const divisions = ref([
  {
    id: '1',
    name: 'Frontend Development',
    departmentId: '1',
    managerId: '1',
    managerName: 'John Doe',
    description: 'Phát triển giao diện người dùng',
    employeeCount: 15,
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Backend Development',
    departmentId: '1',
    managerId: '2',
    managerName: 'Jane Smith',
    description: 'Phát triển hệ thống backend',
    employeeCount: 20,
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '3',
    name: 'DevOps',
    departmentId: '1',
    managerId: '3',
    managerName: 'Mike Johnson',
    description: 'Vận hành và triển khai hệ thống',
    employeeCount: 10,
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '4',
    name: 'Digital Marketing',
    departmentId: '2',
    managerId: '4',
    managerName: 'Sarah Wilson',
    description: 'Tiếp thị số và quảng cáo online',
    employeeCount: 12,
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '5',
    name: 'Content Creation',
    departmentId: '2',
    managerId: '5',
    managerName: 'David Brown',
    description: 'Sáng tạo nội dung và copywriting',
    employeeCount: 8,
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '6',
    name: 'Tuyển dụng',
    departmentId: '3',
    managerId: '6',
    managerName: 'Emily Davis',
    description: 'Tuyển dụng và onboarding nhân viên',
    employeeCount: 8,
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '7',
    name: 'Kế toán',
    departmentId: '4',
    managerId: '7',
    managerName: 'Robert Wilson',
    description: 'Kế toán và báo cáo tài chính',
    employeeCount: 12,
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '8',
    name: 'Bán hàng',
    departmentId: '5',
    managerId: '8',
    managerName: 'Lisa Anderson',
    description: 'Bán hàng và chăm sóc khách hàng',
    employeeCount: 25,
    status: 'active',
    createdAt: '2024-01-15'
  }
])

const managers = ref([
  { id: '1', name: 'John Doe' },
  { id: '2', name: 'Jane Smith' },
  { id: '3', name: 'Mike Johnson' },
  { id: '4', name: 'Sarah Wilson' },
  { id: '5', name: 'David Brown' },
  { id: '6', name: 'Emily Davis' },
  { id: '7', name: 'Robert Wilson' },
  { id: '8', name: 'Lisa Anderson' }
])

// Computed
const filteredDivisions = computed(() => {
  let result = divisions.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(division => 
      division.name.toLowerCase().includes(search) ||
      division.description.toLowerCase().includes(search)
    )
  }

  if (filters.value.departmentId) {
    result = result.filter(division => division.departmentId === filters.value.departmentId)
  }

  if (filters.value.status) {
    result = result.filter(division => division.status === filters.value.status)
  }

  return result
})

const paginatedDivisions = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredDivisions.value.slice(start, end)
})

const totalPages = computed(() => Math.ceil(filteredDivisions.value.length / itemsPerPage))

const activeDivisionsCount = computed(() => 
  divisions.value.filter(division => division.status === 'active').length
)

const totalEmployees = computed(() => 
  divisions.value.reduce((sum, division) => sum + division.employeeCount, 0)
)

const availableManagers = computed(() => managers.value)

// Methods
const getDepartmentName = (departmentId: string) => {
  const dept = departments.value.find(d => d.id === departmentId)
  return dept ? dept.name : 'Không xác định'
}

const getStatusBadgeClass = (status: string) => {
  const classes = {
    active: 'badge bg-green-100 text-green-800',
    inactive: 'badge bg-gray-100 text-gray-800'
  }
  return classes[status as keyof typeof classes] || 'badge bg-gray-100 text-gray-800'
}

const getStatusText = (status: string) => {
  const texts = {
    active: 'Hoạt động',
    inactive: 'Không hoạt động'
  }
  return texts[status as keyof typeof texts] || 'Không xác định'
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('vi-VN')
}

const clearFilters = () => {
  filters.value = {
    search: '',
    departmentId: '',
    status: ''
  }
  currentPage.value = 1
}

const editDivision = (division: any) => {
  editingDivision.value = division
  divisionForm.value = {
    name: division.name,
    departmentId: division.departmentId,
    managerId: division.managerId || '',
    description: division.description,
    status: division.status
  }
}

const viewDivisionDetails = (division: any) => {
  // Navigate to division details page
  console.log('Viewing division:', division.name)
}

const deleteDivision = (division: any) => {
  if (confirm(`Bạn có chắc muốn xóa bộ phận ${division.name}?`)) {
    const index = divisions.value.findIndex(d => d.id === division.id)
    if (index > -1) {
      divisions.value.splice(index, 1)
    }
  }
}

const saveDivision = () => {
  if (editingDivision.value) {
    // Update existing division
    const division = divisions.value.find(d => d.id === editingDivision.value.id)
    if (division) {
      Object.assign(division, {
        ...divisionForm.value,
        managerName: managers.value.find(m => m.id === divisionForm.value.managerId)?.name
      })
    }
  } else {
    // Create new division
    const newDivision = {
      id: Date.now().toString(),
      ...divisionForm.value,
      managerName: managers.value.find(m => m.id === divisionForm.value.managerId)?.name,
      employeeCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    }
    divisions.value.push(newDivision)
  }
  closeDivisionModal()
}

const closeDivisionModal = () => {
  showCreateDivision.value = false
  editingDivision.value = null
  divisionForm.value = {
    name: '',
    departmentId: '',
    managerId: '',
    description: '',
    status: 'active'
  }
}

onMounted(() => {
  console.log('Admin Divisions view mounted')
})
</script>

