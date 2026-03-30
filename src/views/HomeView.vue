<script setup lang="ts">
import MainLayout from '../layouts/MainLayout.vue'
import { useAuth } from '../composables/useAuth'
import { formatCurrency, formatTime } from '../utils/format'

const { currentUser } = useAuth()

// Note: Auth state is initialized in App.vue before mounting

// Mock data - replace with real API calls
const stats = {
  totalEmployees: 156,
  departments: 8,
  presentToday: 142,
  totalSalary: 12500000
}

const recentActivities = [
  {
    id: 1,
    title: 'New employee John Doe joined',
    time: '2 hours ago',
    icon: {
      template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>`
    },
    iconBg: 'bg-green-500'
  },
  {
    id: 2,
    title: 'Salary processed for August',
    time: '4 hours ago',
    icon: {
      template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path></svg>`
    },
    iconBg: 'bg-primary-500'
  },
  {
    id: 3,
    title: 'Department meeting scheduled',
    time: '6 hours ago',
    icon: {
      template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`
    },
    iconBg: 'bg-blue-500'
  }
]

const departmentStats = [
  { id: 1, name: 'Engineering', employeeCount: 45, manager: 'Sarah Johnson', budget: 2500000 },
  { id: 2, name: 'Marketing', employeeCount: 28, manager: 'Mike Chen', budget: 1800000 },
  { id: 3, name: 'Sales', employeeCount: 32, manager: 'Lisa Wang', budget: 2200000 },
  { id: 4, name: 'HR', employeeCount: 15, manager: 'David Kim', budget: 800000 },
  { id: 5, name: 'Finance', employeeCount: 18, manager: 'Emma Davis', budget: 1200000 },
  { id: 6, name: 'Operations', employeeCount: 18, manager: 'Tom Wilson', budget: 1500000 }
]
</script>

<template>
  <MainLayout>
    <div class="space-y-8">
      <!-- Welcome Section -->
      <div class="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 text-white">
        <div class="max-w-4xl">
          <h1 class="heading-1 text-white mb-4">Welcome back, {{ currentUser?.username || 'Admin' }}! 👋</h1>
          <p class="text-xl text-primary-100 mb-6">Here's what's happening with your HR management system today.</p>
          <div class="flex flex-wrap gap-4">
            <div class="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 transition-all duration-300 ease-out hover:bg-white/30">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span class="text-sm font-medium">{{ formatTime(new Date()) }}</span>
            </div>
            <div class="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 transition-all duration-300 ease-out hover:bg-white/30">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <span class="text-sm font-medium">{{ new Date().toLocaleDateString() }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid-modern-4">
        <div class="card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-caption text-gray-500">Total Employees</p>
              <p class="heading-3 text-gray-900">{{ stats.totalEmployees }}</p>
              <p class="text-sm text-green-600 flex items-center mt-1">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                </svg>
                +12% from last month
              </p>
            </div>
            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-caption text-gray-500">Departments</p>
              <p class="heading-3 text-gray-900">{{ stats.departments }}</p>
              <p class="text-sm text-blue-600 flex items-center mt-1">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                </svg>
                +2 new this month
              </p>
            </div>
            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-caption text-gray-500">Present Today</p>
              <p class="heading-3 text-gray-900">{{ stats.presentToday }}</p>
              <p class="text-sm text-amber-600 flex items-center mt-1">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                {{ Math.round((stats.presentToday / stats.totalEmployees) * 100) }}% attendance
              </p>
            </div>
            <div class="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-caption text-gray-500">Total Salary</p>
              <p class="heading-3 text-gray-900">{{ formatCurrency(stats.totalSalary) }}</p>
              <p class="text-sm text-primary-600 flex items-center mt-1">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                </svg>
                +8% from last month
              </p>
            </div>
            <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions & Recent Activity -->
      <div class="grid-modern-2">
        <!-- Quick Actions -->
        <div class="card">
          <h3 class="heading-3 mb-6">Quick Actions</h3>
          <div class="grid grid-cols-2 gap-4">
            <router-link to="/employees/new" class="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 hover:from-primary-100 hover:to-primary-200 transition-all duration-500 ease-out group hover:scale-105">
              <div class="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
              </div>
              <span class="text-sm font-medium text-primary-700">Add Employee</span>
            </router-link>

            <router-link to="/attendance" class="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 transition-all duration-500 ease-out group hover:scale-105">
              <div class="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span class="text-sm font-medium text-green-700">Mark Attendance</span>
            </router-link>

            <router-link to="/salaries" class="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 hover:from-amber-100 hover:to-amber-200 transition-all duration-500 ease-out group hover:scale-105">
              <div class="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                </svg>
              </div>
              <span class="text-sm font-medium text-amber-700">Process Salary</span>
            </router-link>

            <router-link to="/reports" class="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 transition-all duration-500 ease-out group hover:scale-105">
              <div class="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
              <span class="text-sm font-medium text-blue-700">View Reports</span>
            </router-link>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="card">
          <h3 class="heading-3 mb-6">Recent Activity</h3>
          <div class="space-y-4">
            <div v-for="activity in recentActivities" :key="activity.id" class="flex items-start space-x-3 p-3 rounded-xl hover:bg-gray-50/80 transition-all duration-300 ease-out hover:scale-105">
              <div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" :class="activity.iconBg">
                <component :is="activity.icon" class="w-4 h-4 text-white" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900">{{ activity.title }}</p>
                <p class="text-xs text-gray-500">{{ activity.time }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Department Overview -->
      <div class="card">
        <div class="flex items-center justify-between mb-6">
          <h3 class="heading-3">Department Overview</h3>
          <router-link to="/departments" class="btn btn-primary btn-sm">
            View All
          </router-link>
        </div>
        <div class="grid-modern-3">
          <div v-for="dept in departmentStats" :key="dept.id" class="p-4 rounded-xl border border-gray-200/60 hover:border-primary-300/80 transition-all duration-500 ease-out hover:scale-105 hover:shadow-lg">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-semibold text-gray-900">{{ dept.name }}</h4>
              <span class="badge badge-primary">{{ dept.employeeCount }} employees</span>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">Manager:</span>
                <span class="font-medium text-gray-900">{{ dept.manager }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">Budget:</span>
                <span class="font-medium text-gray-900">{{ formatCurrency(dept.budget) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>
