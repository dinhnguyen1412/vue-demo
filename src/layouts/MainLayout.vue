<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Sidebar -->
         <aside class="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl border-r border-gray-200/60 transform transition-all duration-500 ease-out" :class="{ '-translate-x-full': !sidebarOpen }">
             <div class="flex items-center justify-between h-16 px-6 border-b border-gray-200/60">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
          </div>
          <div>
            <h1 class="text-xl font-bold text-gray-900">HR Manager</h1>
            <p class="text-xs text-gray-500">Management System</p>
          </div>
        </div>
                     <button @click="sidebarOpen = false" class="lg:hidden p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100/80 transition-all duration-300 ease-out">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <!-- Navigation -->
      <nav class="px-4 py-6 space-y-2">
        <router-link 
          v-for="item in allNavigationItems" 
          :key="item.name"
          :to="item.href"
          class="nav-link"
          :class="{ 'active': item.current }"
        >
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="item.icon === 'home'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            <path v-else-if="item.icon === 'users'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
            <path v-else-if="item.icon === 'office-building'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            <path v-else-if="item.icon === 'clock'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            <path v-else-if="item.icon === 'currency-dollar'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
            <path v-else-if="item.icon === 'chart-bar'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            <path v-else-if="item.icon === 'cog'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
            <path v-else-if="item.icon === 'view-grid'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
            <path v-else-if="item.icon === 'shield-check'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            <path v-else-if="item.icon === 'chart-pie'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
          </svg>
          {{ item.name }}
        </router-link>
      </nav>

             <!-- User Profile -->
       <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200/60">
                 <div class="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50/80 transition-all duration-300 ease-out hover:scale-105">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
            <span class="text-white font-semibold text-sm">{{ userInitials }}</span>
          </div>
                      <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 truncate">{{ currentUser?.username || 'User' }}</p>
              <p class="text-xs text-gray-500 truncate">{{ currentUser?.email || 'user@example.com' }}</p>
            </div>
          <button @click="logout" class="p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="lg:ml-64">
      <!-- Top Bar -->
             <header class="bg-white shadow-sm border-b border-gray-200/60">
        <div class="flex items-center justify-between h-16 px-6">
          <div class="flex items-center space-x-4">
                         <button @click="sidebarOpen = true" class="lg:hidden p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100/80 transition-all duration-300 ease-out">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
            <h2 class="text-xl font-semibold text-gray-900">{{ currentPageTitle }}</h2>
          </div>
          
          <div class="flex items-center space-x-4">
            <!-- Notifications -->
                         <button class="relative p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100/80 transition-all duration-300 ease-out">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
              </svg>
              <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <!-- Search -->
            <div class="relative">
                             <input 
                 type="text" 
                 placeholder="Search..." 
                 class="w-64 pl-10 pr-4 py-2 text-sm bg-gray-50/80 border border-gray-200/70 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 ease-out hover:border-gray-300/80 hover:bg-gray-50"
               >
              <svg class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="p-6">
        <slot />
      </main>
    </div>

    <!-- Mobile Overlay -->
         <div 
       v-if="sidebarOpen" 
       @click="sidebarOpen = false"
       class="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden transition-opacity duration-300 ease-out"
     ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const { currentUser, logout: authLogout } = useAuth()
const router = useRouter()
const route = useRoute()

const sidebarOpen = ref(false)

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/',
    icon: 'home',
    current: route.path === '/'
  },
  {
    name: 'Nhân viên',
    href: '/employees',
    icon: 'users',
    current: route.path.startsWith('/employees')
  },
  {
    name: 'Phòng ban',
    href: '/departments',
    icon: 'office-building',
    current: route.path === '/departments'
  },
  {
    name: 'Chấm công',
    href: '/attendance',
    icon: 'clock',
    current: route.path === '/attendance'
  },
  {
    name: 'Lương',
    href: '/salaries',
    icon: 'currency-dollar',
    current: route.path === '/salaries'
  },
  {
    name: 'Báo cáo',
    href: '/reports',
    icon: 'chart-bar',
    current: route.path === '/reports'
  }
]

// Add admin navigation items if user is admin
const adminNavigationItems = computed(() => {
  if (currentUser.value?.role === 'admin') {
    return [
      {
        name: 'Admin',
        href: '/admin',
        icon: 'cog',
        current: route.path.startsWith('/admin'),
        children: [
          {
            name: 'Dashboard',
            href: '/admin',
            icon: 'view-grid',
            current: route.path === '/admin'
          },
          {
            name: 'Quản lý người dùng',
            href: '/admin/users',
            icon: 'users',
            current: route.path === '/admin/users'
          },
          {
            name: 'Quản lý phòng ban',
            href: '/admin/departments',
            icon: 'office-building',
            current: route.path === '/admin/departments'
          },
          {
            name: 'Quản lý vai trò',
            href: '/admin/roles',
            icon: 'shield-check',
            current: route.path === '/admin/roles'
          },
          {
            name: 'Cấu trúc tổ chức',
            href: '/admin/organization',
            icon: 'chart-pie',
            current: route.path === '/admin/organization'
          }
        ]
      }
    ]
  }
  return []
})

// Combine regular and admin navigation
const allNavigationItems = computed(() => [...navigationItems, ...adminNavigationItems.value])

const currentPageTitle = computed(() => {
  const currentItem = allNavigationItems.value.find(item => item.current)
  return currentItem ? currentItem.name : 'Dashboard'
})

const userInitials = computed(() => {
  if (!currentUser.value?.username) return 'U'
  return currentUser.value.username.split(' ').map(n => n[0]).join('').toUpperCase()
})

const logout = async () => {
  await authLogout()
  router.push('/login')
}

// Note: Auth state is initialized in App.vue before mounting
</script> 