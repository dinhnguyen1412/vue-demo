<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="heading-1">Quản lý vai trò</h1>
          <p class="text-body mt-2">Quản lý vai trò và quyền truy cập hệ thống</p>
        </div>
        <div class="mt-4 sm:mt-0">
          <button @click="showCreateRole = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Thêm vai trò
          </button>
        </div>
      </div>

      <!-- Roles Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="role in roles" :key="role.id" class="card-hover">
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <div class="flex items-center space-x-3 mb-3">
                <div class="w-10 h-10 rounded-full flex items-center justify-center" :class="getRoleIconClass(role.name)">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900">{{ role.displayName }}</h3>
                  <p class="text-sm text-gray-600">{{ role.description }}</p>
                </div>
              </div>
              
              <div class="space-y-2 mb-4">
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Người dùng:</span>
                  <span class="font-medium text-gray-900">{{ role.userCount }}</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Quyền:</span>
                  <span class="font-medium text-gray-900">{{ role.permissions.length }}</span>
                </div>
              </div>

              <div class="flex flex-wrap gap-2 mb-4">
                <span v-for="permission in role.permissions.slice(0, 3)" :key="permission" class="badge bg-primary-100 text-primary-800">
                  {{ permission }}
                </span>
                <span v-if="role.permissions.length > 3" class="badge bg-gray-100 text-gray-800">
                  +{{ role.permissions.length - 3 }}
                </span>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-4 border-t border-gray-200/60">
            <div class="flex items-center space-x-2">
              <button @click="editRole(role)" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
                Chỉnh sửa
              </button>
              <button @click="viewRoleDetails(role)" class="btn btn-primary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                Chi tiết
              </button>
            </div>
            <button @click="deleteRole(role)" class="btn btn-danger btn-sm hover:scale-105 transition-transform duration-300 ease-out">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="roles.length === 0" class="card text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">Không có vai trò nào</h3>
        <p class="mt-1 text-sm text-gray-500">Bắt đầu tạo vai trò đầu tiên để quản lý quyền truy cập.</p>
        <div class="mt-6">
          <button @click="showCreateRole = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Thêm vai trò
          </button>
        </div>
      </div>
    </div>

    <!-- Create/Edit Role Modal -->
    <div v-if="showCreateRole || editingRole" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 transition-opacity" aria-hidden="true">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <div class="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all duration-500 ease-out sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 sm:mx-0 sm:h-10 sm:w-10">
                <svg class="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 class="text-lg leading-6 font-medium text-gray-900">
                  {{ editingRole ? 'Chỉnh sửa vai trò' : 'Thêm vai trò mới' }}
                </h3>
                <div class="mt-4 space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tên vai trò</label>
                    <input v-model="roleForm.name" type="text" class="form-input" placeholder="Nhập tên vai trò">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tên hiển thị</label>
                    <input v-model="roleForm.displayName" type="text" class="form-input" placeholder="Nhập tên hiển thị">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
                    <textarea v-model="roleForm.description" rows="3" class="form-input" placeholder="Nhập mô tả vai trò"></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Quyền</label>
                    <div class="space-y-2">
                      <label v-for="permission in availablePermissions" :key="permission" class="flex items-center">
                        <input
                          v-model="roleForm.permissions"
                          :value="permission"
                          type="checkbox"
                          class="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2 transition-all duration-300 ease-out"
                        >
                        <span class="ml-2 text-sm text-gray-700">{{ permission }}</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="saveRole" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
              {{ editingRole ? 'Cập nhật' : 'Tạo' }}
            </button>
            <button @click="closeRoleModal" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
              Hủy
            </button>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import MainLayout from '../layouts/MainLayout.vue'

// State
const showCreateRole = ref(false)
const editingRole = ref<any>(null)

const roleForm = ref({
  name: '',
  displayName: '',
  description: '',
  permissions: [] as string[]
})

// Mock data
const roles = ref([
  {
    id: '1',
    name: 'admin',
    displayName: 'Administrator',
    description: 'Quản trị viên hệ thống với toàn quyền truy cập',
    permissions: ['read', 'write', 'delete', 'admin', 'user_management', 'system_settings'],
    userCount: 2
  },
  {
    id: '2',
    name: 'manager',
    displayName: 'Manager',
    description: 'Quản lý với quyền quản lý nhân viên và báo cáo',
    permissions: ['read', 'write', 'employee_management', 'reports'],
    userCount: 5
  },
  {
    id: '3',
    name: 'hr',
    displayName: 'HR',
    description: 'Nhân viên nhân sự với quyền quản lý nhân viên',
    permissions: ['read', 'write', 'employee_management'],
    userCount: 3
  },
  {
    id: '4',
    name: 'employee',
    displayName: 'Employee',
    description: 'Nhân viên thường với quyền đọc thông tin cơ bản',
    permissions: ['read'],
    userCount: 45
  }
])

const availablePermissions = [
  'read',
  'write',
  'delete',
  'admin',
  'user_management',
  'employee_management',
  'system_settings',
  'reports',
  'attendance_management',
  'salary_management'
]

// Methods
const getRoleIconClass = (roleName: string) => {
  const classes = {
    admin: 'bg-red-100 text-red-600',
    manager: 'bg-blue-100 text-blue-600',
    hr: 'bg-green-100 text-green-600',
    employee: 'bg-gray-100 text-gray-600'
  }
  return classes[roleName as keyof typeof classes] || 'bg-gray-100 text-gray-600'
}

const editRole = (role: any) => {
  editingRole.value = role
  roleForm.value = {
    name: role.name,
    displayName: role.displayName,
    description: role.description,
    permissions: [...role.permissions]
  }
}

const viewRoleDetails = (role: any) => {
  // Navigate to role details page
  console.log('Viewing role:', role.name)
}

const deleteRole = (role: any) => {
  if (confirm(`Bạn có chắc muốn xóa vai trò ${role.displayName}?`)) {
    const index = roles.value.findIndex(r => r.id === role.id)
    if (index > -1) {
      roles.value.splice(index, 1)
    }
  }
}

const saveRole = () => {
  if (editingRole.value) {
    // Update existing role
    const role = roles.value.find(r => r.id === editingRole.value.id)
    if (role) {
      Object.assign(role, roleForm.value)
    }
  } else {
    // Create new role
    const newRole = {
      id: Date.now().toString(),
      ...roleForm.value,
      userCount: 0
    }
    roles.value.push(newRole)
  }
  closeRoleModal()
}

const closeRoleModal = () => {
  showCreateRole.value = false
  editingRole.value = null
  roleForm.value = {
    name: '',
    displayName: '',
    description: '',
    permissions: []
  }
}

onMounted(() => {
  console.log('Admin Roles view mounted')
})
</script>
