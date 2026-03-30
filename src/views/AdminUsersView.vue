<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="heading-1">Quản lý người dùng</h1>
          <p class="text-body mt-2">Quản lý tài khoản và phân quyền người dùng</p>
        </div>
        <div class="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <button @click="showFilters = !showFilters" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
            </svg>
            Bộ lọc
          </button>
          <button @click="showCreateUser = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Thêm người dùng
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
              placeholder="Tên, email, username..."
              class="form-input"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Vai trò</label>
            <select v-model="filters.role" class="form-input">
              <option value="">Tất cả vai trò</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="employee">Employee</option>
              <option value="hr">HR</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
            <select v-model="filters.status" class="form-input">
              <option value="">Tất cả trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="inactive">Không hoạt động</option>
              <option value="suspended">Tạm khóa</option>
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
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng người dùng</p>
              <p class="text-2xl font-bold text-gray-900">{{ filteredUsers.length }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-green-100 text-green-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Hoạt động</p>
              <p class="text-2xl font-bold text-gray-900">{{ activeUsersCount }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-amber-100 text-amber-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Cảnh báo</p>
              <p class="text-2xl font-bold text-gray-900">{{ warningUsersCount }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-red-100 text-red-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L5.636 5.636"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Bị khóa</p>
              <p class="text-2xl font-bold text-gray-900">{{ suspendedUsersCount }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Users Table -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="table-modern">
            <thead>
              <tr>
                <th>Người dùng</th>
                <th>Vai trò</th>
                <th>Trạng thái</th>
                <th>Lần đăng nhập cuối</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in paginatedUsers" :key="user.id" class="hover:bg-gray-50/60 transition-colors duration-300 ease-out">
                <td>
                  <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span class="text-sm font-medium text-primary-600">{{ getUserInitials(user) }}</span>
                    </div>
                    <div>
                      <p class="font-medium text-gray-900">{{ user.fullName }}</p>
                      <p class="text-sm text-gray-500">{{ user.email }}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="badge" :class="getRoleBadgeClass(user.role)">
                    {{ getRoleDisplayName(user.role) }}
                  </span>
                </td>
                <td>
                  <span class="badge" :class="getStatusBadgeClass(user.status)">
                    {{ getStatusDisplayName(user.status) }}
                  </span>
                </td>
                <td>
                  <span class="text-sm text-gray-600">{{ formatTime(user.lastLogin) }}</span>
                </td>
                <td>
                  <div class="flex items-center space-x-2">
                    <button @click="editUser(user)" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                    </button>
                    <button @click="toggleUserStatus(user)" class="btn btn-sm" :class="user.status === 'active' ? 'btn-warning' : 'btn-success'" @click="toggleUserStatus(user)">
                      <svg v-if="user.status === 'active'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L5.636 5.636"></path>
                      </svg>
                      <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                      </svg>
                    </button>
                    <button @click="deleteUser(user)" class="btn btn-danger btn-sm hover:scale-105 transition-transform duration-300 ease-out">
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
        <div class="flex items-center justify-between mt-6">
          <div class="text-sm text-gray-700">
            Hiển thị {{ paginationStart + 1 }}-{{ paginationEnd }} của {{ filteredUsers.length }} kết quả
          </div>
          <div class="flex items-center space-x-2">
            <button @click="prevPage" :disabled="currentPage === 1" class="btn btn-secondary btn-sm disabled:opacity-50 hover:scale-105 transition-transform duration-300 ease-out">
              Trước
            </button>
            <span class="text-sm text-gray-700">{{ currentPage }} / {{ totalPages }}</span>
            <button @click="nextPage" :disabled="currentPage === totalPages" class="btn btn-secondary btn-sm disabled:opacity-50 hover:scale-105 transition-transform duration-300 ease-out">
              Sau
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Create/Edit User Modal -->
    <div v-if="showCreateUser || editingUser" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 transition-opacity" aria-hidden="true">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <div class="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all duration-500 ease-out sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 sm:mx-0 sm:h-10 sm:w-10">
                <svg class="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </div>
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-900">
                  {{ editingUser ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới' }}
                </h3>
                <div class="mt-4 space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Họ và tên</label>
                    <input v-model="userForm.fullName" type="text" class="form-input" placeholder="Nhập họ và tên">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input v-model="userForm.email" type="email" class="form-input" placeholder="Nhập email">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Username</label>
                    <input v-model="userForm.username" type="text" class="form-input" placeholder="Nhập username">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Vai trò</label>
                    <select v-model="userForm.role" class="form-input">
                      <option value="employee">Nhân viên</option>
                      <option value="manager">Quản lý</option>
                      <option value="hr">HR</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div v-if="!editingUser">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Mật khẩu</label>
                    <input v-model="userForm.password" type="password" class="form-input" placeholder="Nhập mật khẩu">
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="saveUser" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
              {{ editingUser ? 'Cập nhật' : 'Tạo' }}
            </button>
            <button @click="closeUserModal" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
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
import { formatTime } from '../utils/format'

// State
const showFilters = ref(false)
const showCreateUser = ref(false)
const editingUser = ref<any>(null)
const currentPage = ref(1)
const itemsPerPage = 10

const filters = ref({
  search: '',
  role: '',
  status: ''
})

const userForm = ref({
  fullName: '',
  email: '',
  username: '',
  role: 'employee',
  password: ''
})

// Mock data
const users = ref([
  {
    id: '1',
    fullName: 'Admin User',
    email: 'admin@company.com',
    username: 'admin',
    role: 'admin',
    status: 'active',
    lastLogin: new Date(Date.now() - 1000 * 60 * 30)
  },
  {
    id: '2',
    fullName: 'Manager User',
    email: 'manager@company.com',
    username: 'manager',
    role: 'manager',
    status: 'active',
    lastLogin: new Date(Date.now() - 1000 * 60 * 60 * 2)
  },
  {
    id: '3',
    fullName: 'HR User',
    email: 'hr@company.com',
    username: 'hr_user',
    role: 'hr',
    status: 'active',
    lastLogin: new Date(Date.now() - 1000 * 60 * 60 * 4)
  },
  {
    id: '4',
    fullName: 'Employee User',
    email: 'employee@company.com',
    username: 'employee',
    role: 'employee',
    status: 'inactive',
    lastLogin: new Date(Date.now() - 1000 * 60 * 60 * 24)
  },
  {
    id: '5',
    fullName: 'Suspended User',
    email: 'suspended@company.com',
    username: 'suspended',
    role: 'employee',
    status: 'suspended',
    lastLogin: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7)
  }
])

// Computed
const filteredUsers = computed(() => {
  let filtered = users.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(user => 
      user.fullName.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search) ||
      user.username.toLowerCase().includes(search)
    )
  }

  if (filters.value.role) {
    filtered = filtered.filter(user => user.role === filters.value.role)
  }

  if (filters.value.status) {
    filtered = filtered.filter(user => user.status === filters.value.status)
  }

  return filtered
})

const totalPages = computed(() => Math.ceil(filteredUsers.value.length / itemsPerPage))
const paginationStart = computed(() => (currentPage.value - 1) * itemsPerPage)
const paginationEnd = computed(() => Math.min(paginationStart.value + itemsPerPage, filteredUsers.value.length))
const paginatedUsers = computed(() => filteredUsers.value.slice(paginationStart.value, paginationEnd.value))

const activeUsersCount = computed(() => users.value.filter(u => u.status === 'active').length)
const warningUsersCount = computed(() => users.value.filter(u => u.status === 'inactive').length)
const suspendedUsersCount = computed(() => users.value.filter(u => u.status === 'suspended').length)

// Methods
const clearFilters = () => {
  filters.value = { search: '', role: '', status: '' }
  currentPage.value = 1
}

const applyFilters = () => {
  currentPage.value = 1
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const getUserInitials = (user: any) => {
  return user.fullName.split(' ').map((n: string) => n[0]).join('').toUpperCase()
}

const getRoleBadgeClass = (role: string) => {
  const classes = {
    admin: 'bg-red-100 text-red-800',
    manager: 'bg-blue-100 text-blue-800',
    hr: 'bg-green-100 text-green-800',
    employee: 'bg-gray-100 text-gray-800'
  }
  return classes[role as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getRoleDisplayName = (role: string) => {
  const names = {
    admin: 'Admin',
    manager: 'Quản lý',
    hr: 'HR',
    employee: 'Nhân viên'
  }
  return names[role as keyof typeof names] || role
}

const getStatusBadgeClass = (status: string) => {
  const classes = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-amber-100 text-amber-800',
    suspended: 'bg-red-100 text-red-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getStatusDisplayName = (status: string) => {
  const names = {
    active: 'Hoạt động',
    inactive: 'Không hoạt động',
    suspended: 'Tạm khóa'
  }
  return names[status as keyof typeof names] || status
}

const editUser = (user: any) => {
  editingUser.value = user
  userForm.value = {
    fullName: user.fullName,
    email: user.email,
    username: user.username,
    role: user.role,
    password: ''
  }
}

const toggleUserStatus = (user: any) => {
  if (user.status === 'active') {
    user.status = 'suspended'
  } else {
    user.status = 'active'
  }
}

const deleteUser = (user: any) => {
  if (confirm(`Bạn có chắc muốn xóa người dùng ${user.fullName}?`)) {
    const index = users.value.findIndex(u => u.id === user.id)
    if (index > -1) {
      users.value.splice(index, 1)
    }
  }
}

const saveUser = () => {
  if (editingUser.value) {
    // Update existing user
    const user = users.value.find(u => u.id === editingUser.value.id)
    if (user) {
      Object.assign(user, userForm.value)
    }
  } else {
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      ...userForm.value,
      status: 'active',
      lastLogin: new Date()
    }
    users.value.push(newUser)
  }
  closeUserModal()
}

const closeUserModal = () => {
  showCreateUser.value = false
  editingUser.value = null
  userForm.value = {
    fullName: '',
    email: '',
    username: '',
    role: 'employee',
    password: ''
  }
}

onMounted(() => {
  console.log('Admin Users view mounted')
})
</script>
