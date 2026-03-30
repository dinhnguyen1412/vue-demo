<template>
  <MainLayout>
    <div class="space-y-8">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="heading-1">Admin Dashboard</h1>
          <p class="text-body mt-2">Quản lý hệ thống và cấu hình tổ chức</p>
        </div>
        <div class="mt-4 sm:mt-0">
          <button @click="showSystemSettings = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            Cài đặt hệ thống
          </button>
        </div>
      </div>

      <!-- Stats Overview -->
      <div class="grid-modern-4">
        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-primary-100 text-primary-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng nhân viên</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.totalEmployees }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-green-100 text-green-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Phòng ban</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.totalDepartments }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-blue-100 text-blue-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Quyền truy cập</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.totalRoles }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-amber-100 text-amber-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Hoạt động gần đây</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.recentActivities }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Management Sections -->
      <div class="grid-modern-2">
        <!-- User Management -->
        <div class="card">
          <div class="flex items-center justify-between mb-6">
            <h3 class="heading-3">Quản lý người dùng</h3>
            <router-link to="/admin/users" class="btn btn-primary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
              Xem tất cả
            </router-link>
          </div>
          <div class="space-y-4">
            <div class="flex items-center justify-between p-4 bg-gray-50/60 rounded-xl hover:bg-gray-100/80 transition-all duration-300 ease-out">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-gray-900">Quản lý tài khoản</p>
                  <p class="text-sm text-gray-600">Tạo, chỉnh sửa và xóa tài khoản người dùng</p>
                </div>
              </div>
              <router-link to="/admin/users" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                Quản lý
              </router-link>
            </div>

            <div class="flex items-center justify-between p-4 bg-gray-50/60 rounded-xl hover:bg-gray-100/80 transition-all duration-300 ease-out">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-gray-900">Phân quyền</p>
                  <p class="text-sm text-gray-600">Quản lý vai trò và quyền truy cập</p>
                </div>
              </div>
              <router-link to="/admin/roles" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                Quản lý
              </router-link>
            </div>
          </div>
        </div>

        <!-- Organization Management -->
        <div class="card">
          <div class="flex items-center justify-between mb-6">
            <h3 class="heading-3">Quản lý tổ chức</h3>
            <router-link to="/admin/organization" class="btn btn-primary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
              Xem tất cả
            </router-link>
          </div>
          <div class="space-y-4">
            <div class="flex items-center justify-between p-4 bg-gray-50/60 rounded-xl hover:bg-gray-100/80 transition-all duration-300 ease-out">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-gray-900">Phòng ban</p>
                  <p class="text-sm text-gray-600">Quản lý cấu trúc phòng ban</p>
                </div>
              </div>
              <router-link to="/admin/departments" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                Quản lý
              </router-link>
            </div>

            <div class="flex items-center justify-between p-4 bg-gray-50/60 rounded-xl hover:bg-gray-100/80 transition-all duration-300 ease-out">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-gray-900">Bộ phận</p>
                  <p class="text-sm text-gray-600">Quản lý các bộ phận trong phòng ban</p>
                </div>
              </div>
              <router-link to="/admin/divisions" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
                Quản lý
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- System Settings -->
      <div class="card">
        <div class="flex items-center justify-between mb-6">
          <h3 class="heading-3">Cài đặt hệ thống</h3>
          <button @click="showSystemSettings = true" class="btn btn-primary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
            Cài đặt
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-4 border border-gray-200/60 rounded-xl hover:border-primary-300/80 transition-all duration-300 ease-out">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h4 class="font-medium text-gray-900">Sao lưu dữ liệu</h4>
            </div>
            <p class="text-sm text-gray-600 mb-3">Cấu hình tự động sao lưu và khôi phục dữ liệu</p>
            <button class="text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors duration-300 ease-out">
              Cấu hình
            </button>
          </div>

          <div class="p-4 border border-gray-200/60 rounded-xl hover:border-primary-300/80 transition-all duration-300 ease-out">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h4 class="font-medium text-gray-900">Bảo mật</h4>
            </div>
            <p class="text-sm text-gray-600 mb-3">Cài đặt chính sách bảo mật và xác thực</p>
            <button class="text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors duration-300 ease-out">
              Cấu hình
            </button>
          </div>

          <div class="p-4 border border-gray-200/60 rounded-xl hover:border-primary-300/80 transition-all duration-300 ease-out">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h4 class="font-medium text-gray-900">Hiệu suất</h4>
            </div>
            <p class="text-sm text-gray-600 mb-3">Tối ưu hóa hiệu suất hệ thống</p>
            <button class="text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors duration-300 ease-out">
              Cấu hình
            </button>
          </div>

          <div class="p-4 border border-gray-200/60 rounded-xl hover:border-primary-300/80 transition-all duration-300 ease-out">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
              <h4 class="font-medium text-gray-900">Báo cáo</h4>
            </div>
            <p class="text-sm text-gray-600 mb-3">Cấu hình báo cáo và thống kê</p>
            <button class="text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors duration-300 ease-out">
              Cấu hình
            </button>
          </div>
        </div>
      </div>

      <!-- Recent System Logs -->
      <div class="card">
        <div class="flex items-center justify-between mb-6">
          <h3 class="heading-3">Nhật ký hệ thống</h3>
          <button @click="refreshLogs" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">
            Làm mới
          </button>
        </div>
        <div class="space-y-3">
          <div v-for="log in systemLogs" :key="log.id" class="flex items-center space-x-4 p-3 rounded-xl hover:bg-gray-50/80 transition-all duration-300 ease-out">
            <div class="w-2 h-2 rounded-full" :class="getLogStatusColor(log.level)"></div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900">{{ log.message }}</p>
              <p class="text-xs text-gray-500">{{ formatTime(log.timestamp) }}</p>
            </div>
            <span class="text-xs px-2 py-1 rounded-full" :class="getLogBadgeClass(log.level)">
              {{ log.level }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- System Settings Modal -->
    <div v-if="showSystemSettings" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 transition-opacity" aria-hidden="true">
          <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <div class="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all duration-500 ease-out sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-primary-100 sm:mx-0 sm:h-10 sm:w-10">
                <svg class="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                <h3 class="text-lg leading-6 font-medium text-gray-900">Cài đặt hệ thống</h3>
                <div class="mt-2">
                  <p class="text-sm text-gray-500">Cấu hình các thông số hệ thống quan trọng</p>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="showSystemSettings = false" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
              Đóng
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
import { formatTime } from '../utils/format'

// State
const showSystemSettings = ref(false)

// Mock data
const stats = ref({
  totalEmployees: 156,
  totalDepartments: 8,
  totalRoles: 12,
  recentActivities: 24
})

const systemLogs = ref([
  {
    id: 1,
    level: 'info',
    message: 'Hệ thống khởi động thành công',
    timestamp: new Date(Date.now() - 1000 * 60 * 5)
  },
  {
    id: 2,
    level: 'warning',
    message: 'Cần cập nhật mật khẩu cho 5 tài khoản',
    timestamp: new Date(Date.now() - 1000 * 60 * 15)
  },
  {
    id: 3,
    level: 'success',
    message: 'Sao lưu dữ liệu hoàn tất',
    timestamp: new Date(Date.now() - 1000 * 60 * 30)
  },
  {
    id: 4,
    level: 'error',
    message: 'Lỗi kết nối cơ sở dữ liệu',
    timestamp: new Date(Date.now() - 1000 * 60 * 45)
  }
])

// Methods
const refreshLogs = () => {
  // Simulate refreshing logs
  console.log('Refreshing system logs...')
}

const getLogStatusColor = (level: string) => {
  const colors = {
    info: 'bg-blue-500',
    warning: 'bg-amber-500',
    success: 'bg-green-500',
    error: 'bg-red-500'
  }
  return colors[level as keyof typeof colors] || 'bg-gray-500'
}

const getLogBadgeClass = (level: string) => {
  const classes = {
    info: 'bg-blue-100 text-blue-800',
    warning: 'bg-amber-100 text-amber-800',
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800'
  }
  return classes[level as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

onMounted(() => {
  // Initialize admin data
  console.log('Admin view mounted')
})
</script>
