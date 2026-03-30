<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Báo cáo & Thống kê</h1>
          <p class="mt-2 text-sm text-gray-700">Xem các báo cáo và thống kê về nhân sự</p>
        </div>
        <div class="mt-4 sm:mt-0 flex space-x-3">
          <button @click="exportReport" class="btn-secondary">
            <DocumentArrowDownIcon class="w-4 h-4 mr-2" />
            Xuất báo cáo
          </button>
          <button @click="refreshData" class="btn-primary">
            <ArrowPathIcon class="w-4 h-4 mr-2" />
            Làm mới
          </button>
        </div>
      </div>

      <!-- Date Range Picker -->
      <div class="card">
        <div class="flex items-center space-x-4">
          <div>
            <label class="form-label">Từ ngày</label>
            <input v-model="dateRange.start" type="date" class="form-input" />
          </div>
          <div>
            <label class="form-label">Đến ngày</label>
            <input v-model="dateRange.end" type="date" class="form-input" />
          </div>
          <div class="flex items-end">
            <button @click="applyDateRange" class="btn-primary">
              Áp dụng
            </button>
          </div>
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <UsersIcon class="h-8 w-8 text-blue-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Tổng nhân viên</p>
              <p class="text-2xl font-semibold text-gray-900">{{ summary.totalEmployees }}</p>
              <p class="text-sm text-green-600">+{{ summary.newEmployees }} mới</p>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <CurrencyDollarIcon class="h-8 w-8 text-green-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Tổng lương</p>
              <p class="text-2xl font-semibold text-gray-900">{{ formatCurrency(summary.totalSalary) }}</p>
              <p class="text-sm text-green-600">+{{ summary.salaryIncrease }}%</p>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <ClockIcon class="h-8 w-8 text-yellow-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Đi muộn trung bình</p>
              <p class="text-2xl font-semibold text-gray-900">{{ summary.avgLate }}%</p>
              <p class="text-sm text-red-600">+{{ summary.lateIncrease }}%</p>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <CalendarIcon class="h-8 w-8 text-purple-600" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-500">Nghỉ phép trung bình</p>
              <p class="text-2xl font-semibold text-gray-900">{{ summary.avgLeave }} ngày</p>
              <p class="text-sm text-blue-600">/nhân viên/tháng</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Employee Growth Chart -->
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Tăng trưởng nhân viên</h3>
          <div class="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div class="text-center text-gray-500">
              <ChartBarIcon class="h-12 w-12 mx-auto mb-2" />
              <p>Biểu đồ tăng trưởng nhân viên</p>
              <p class="text-sm">(Cần tích hợp thư viện chart)</p>
            </div>
          </div>
        </div>

        <!-- Department Distribution -->
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Phân bố theo phòng ban</h3>
          <div class="space-y-3">
            <div v-for="dept in departmentStats" :key="dept.id" class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="w-3 h-3 rounded-full mr-3" :style="{ backgroundColor: dept.color }"></div>
                <span class="text-sm font-medium text-gray-900">{{ dept.name }}</span>
              </div>
              <div class="flex items-center space-x-2">
                <div class="w-24 bg-gray-200 rounded-full h-2">
                  <div class="bg-blue-600 h-2 rounded-full" :style="{ width: dept.percentage + '%' }"></div>
                </div>
                <span class="text-sm text-gray-500 w-12 text-right">{{ dept.count }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Detailed Reports -->
      <div class="card">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Báo cáo chi tiết</h3>
        <div class="space-y-4">
          <!-- Employee Turnover Report -->
          <div class="border border-gray-200 rounded-lg p-4">
            <h4 class="font-medium text-gray-900 mb-2">Báo cáo thay đổi nhân viên</h4>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span class="text-gray-500">Nhân viên mới:</span>
                <span class="font-medium text-green-600 ml-2">{{ turnoverReport.newHires }}</span>
              </div>
              <div>
                <span class="text-gray-500">Nghỉ việc:</span>
                <span class="font-medium text-red-600 ml-2">{{ turnoverReport.terminations }}</span>
              </div>
              <div>
                <span class="text-gray-500">Tỷ lệ thay đổi:</span>
                <span class="font-medium text-blue-600 ml-2">{{ turnoverReport.turnoverRate }}%</span>
              </div>
              <div>
                <span class="text-gray-500">Thời gian trung bình:</span>
                <span class="font-medium text-gray-900 ml-2">{{ turnoverReport.avgTenure }} năm</span>
              </div>
            </div>
          </div>

          <!-- Salary Report -->
          <div class="border border-gray-200 rounded-lg p-4">
            <h4 class="font-medium text-gray-900 mb-2">Báo cáo lương</h4>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span class="text-gray-500">Lương trung bình:</span>
                <span class="font-medium text-green-600 ml-2">{{ formatCurrency(salaryReport.avgSalary) }}</span>
              </div>
              <div>
                <span class="text-gray-500">Lương cao nhất:</span>
                <span class="font-medium text-blue-600 ml-2">{{ formatCurrency(salaryReport.maxSalary) }}</span>
              </div>
              <div>
                <span class="text-gray-500">Lương thấp nhất:</span>
                <span class="font-medium text-yellow-600 ml-2">{{ formatCurrency(salaryReport.minSalary) }}</span>
              </div>
              <div>
                <span class="text-gray-500">Tăng lương TB:</span>
                <span class="font-medium text-green-600 ml-2">{{ salaryReport.avgIncrease }}%</span>
              </div>
            </div>
          </div>

          <!-- Attendance Report -->
          <div class="border border-gray-200 rounded-lg p-4">
            <h4 class="font-medium text-gray-900 mb-2">Báo cáo chấm công</h4>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span class="text-gray-500">Đi muộn trung bình:</span>
                <span class="font-medium text-red-600 ml-2">{{ attendanceReport.avgLate }} lần/tháng</span>
              </div>
              <div>
                <span class="text-gray-500">Vắng mặt:</span>
                <span class="font-medium text-yellow-600 ml-2">{{ attendanceReport.absences }} ngày</span>
              </div>
              <div>
                <span class="text-gray-500">Làm thêm giờ:</span>
                <span class="font-medium text-blue-600 ml-2">{{ attendanceReport.overtime }} giờ</span>
              </div>
              <div>
                <span class="text-gray-500">Tỷ lệ đúng giờ:</span>
                <span class="font-medium text-green-600 ml-2">{{ attendanceReport.onTimeRate }}%</span>
              </div>
            </div>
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
  UsersIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CalendarIcon,
  ChartBarIcon,
  DocumentArrowDownIcon,
  ArrowPathIcon
} from '@heroicons/vue/24/outline'
import { formatCurrency } from '../utils/format'

// Date range
const dateRange = ref({
  start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
  end: new Date().toISOString().split('T')[0]
})

// Summary data
const summary = ref({
  totalEmployees: 156,
  newEmployees: 12,
  totalSalary: 2500000000,
  salaryIncrease: 5.2,
  avgLate: 8.5,
  lateIncrease: 2.1,
  avgLeave: 2.3
})

// Department statistics
const departmentStats = ref([
  { id: 1, name: 'IT', count: 45, percentage: 29, color: '#3B82F6' },
  { id: 2, name: 'HR', count: 12, percentage: 8, color: '#10B981' },
  { id: 3, name: 'Sales', count: 38, percentage: 24, color: '#F59E0B' },
  { id: 4, name: 'Marketing', count: 25, percentage: 16, color: '#8B5CF6' },
  { id: 5, name: 'Finance', count: 18, percentage: 12, color: '#EF4444' },
  { id: 6, name: 'Operations', count: 18, percentage: 12, color: '#6B7280' }
])

// Turnover report
const turnoverReport = ref({
  newHires: 12,
  terminations: 3,
  turnoverRate: 2.1,
  avgTenure: 3.2
})

// Salary report
const salaryReport = ref({
  avgSalary: 16000000,
  maxSalary: 45000000,
  minSalary: 8000000,
  avgIncrease: 5.2
})

// Attendance report
const attendanceReport = ref({
  avgLate: 2.3,
  absences: 45,
  overtime: 120,
  onTimeRate: 87.5
})

const applyDateRange = () => {
  // TODO: Implement date range filtering
  console.log('Apply date range:', dateRange.value)
}

const exportReport = () => {
  // TODO: Implement report export
  console.log('Export report')
}

const refreshData = () => {
  // TODO: Implement data refresh
  console.log('Refresh data')
}

onMounted(() => {
  // TODO: Load initial data
})
</script> 