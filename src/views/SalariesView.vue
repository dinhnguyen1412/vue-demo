<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Quản lý Lương</h1>
          <p class="mt-2 text-sm text-gray-700">Quản lý và tính toán lương nhân viên</p>
        </div>
        <div class="mt-4 sm:mt-0 space-x-3">
          <button @click="showPayrollModal = true" class="btn-primary">
            <CalculatorIcon class="w-4 h-4 mr-2" />
            Tính lương tháng
          </button>
          <button @click="exportPayroll" class="btn-secondary">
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
                <CurrencyDollarIcon class="w-5 h-5 text-success-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng lương cơ bản</p>
              <p class="text-2xl font-semibold text-gray-900">{{ formatCurrency(totalBaseSalary) }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-warning-100 rounded-lg flex items-center justify-center">
                <BanknotesIcon class="w-5 h-5 text-warning-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng lương thực lãnh</p>
              <p class="text-2xl font-semibold text-gray-900">{{ formatCurrency(totalNetSalary) }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-danger-100 rounded-lg flex items-center justify-center">
                <MinusIcon class="w-5 h-5 text-danger-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng khấu trừ</p>
              <p class="text-2xl font-semibold text-gray-900">{{ formatCurrency(totalDeductions) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="card">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="form-label">Tháng</label>
            <select v-model="selectedMonth" class="form-input">
              <option v-for="month in months" :key="month.value" :value="month.value">
                {{ month.label }}
              </option>
            </select>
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
            <label class="form-label">Tìm kiếm</label>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Tên nhân viên..."
              class="form-input"
            />
          </div>
          <div class="flex items-end">
            <button @click="clearFilters" class="btn-secondary w-full">
              <XMarkIcon class="w-4 h-4 mr-2" />
              Xóa bộ lọc
            </button>
          </div>
        </div>
      </div>

      <!-- Salaries Table -->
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
                  Lương cơ bản
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thưởng
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Khấu trừ
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thực lãnh
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="salary in filteredSalaries" :key="salary.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <div class="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span class="text-sm font-medium text-primary-600">
                          {{ salary.employee.firstName.charAt(0) }}{{ salary.employee.lastName.charAt(0) }}
                        </span>
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ formatFullName(salary.employee) }}</div>
                      <div class="text-sm text-gray-500">{{ salary.employee.employeeId }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ salary.employee.department }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ formatCurrency(salary.baseSalary) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-success-600">
                  +{{ formatCurrency(salary.bonus) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-danger-600">
                  -{{ formatCurrency(salary.deductions) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {{ formatCurrency(salary.netSalary) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex space-x-2">
                    <button @click="viewSalaryDetails(salary)" class="text-primary-600 hover:text-primary-900">
                      <EyeIcon class="w-4 h-4" />
                    </button>
                    <button @click="editSalary(salary)" class="text-warning-600 hover:text-warning-900">
                      <PencilIcon class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Payroll Calculation Modal -->
      <div v-if="showPayrollModal" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
          
          <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <form @submit.prevent="calculatePayroll">
              <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div class="sm:flex sm:items-start">
                  <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
                      Tính lương tháng
                    </h3>
                    
                    <div class="space-y-4">
                      <div>
                        <label class="form-label">Tháng</label>
                        <select v-model="payrollForm.month" required class="form-input">
                          <option v-for="month in months" :key="month.value" :value="month.value">
                            {{ month.label }}
                          </option>
                        </select>
                      </div>
                      
                      <div>
                        <label class="form-label">Năm</label>
                        <input
                          v-model="payrollForm.year"
                          type="number"
                          required
                          min="2020"
                          max="2030"
                          class="form-input"
                          placeholder="2024"
                        />
                      </div>
                      
                      <div>
                        <label class="form-label">Phòng ban</label>
                        <select v-model="payrollForm.department" class="form-input">
                          <option value="">Tất cả phòng ban</option>
                          <option v-for="dept in departments" :key="dept.id" :value="dept.id">
                            {{ dept.name }}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="submit"
                  class="btn-primary sm:ml-3 sm:w-auto"
                  :disabled="isCalculating"
                >
                  <span v-if="isCalculating">Đang tính...</span>
                  <span v-else>Tính lương</span>
                </button>
                <button
                  type="button"
                  @click="showPayrollModal = false"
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
import { formatCurrency, formatFullName } from '../utils/format'
import type { Employee, Department, Salary } from '../types'
import MainLayout from '../layouts/MainLayout.vue'
import {
  CalculatorIcon,
  ArrowDownTrayIcon,
  UsersIcon,
  CurrencyDollarIcon,
  BanknotesIcon,
  MinusIcon,
  XMarkIcon,
  EyeIcon,
  PencilIcon
} from '@heroicons/vue/24/outline'

// State
const employees = ref<Employee[]>([])
const departments = ref<Department[]>([])
const salaries = ref<Salary[]>([])
const showPayrollModal = ref(false)
const isCalculating = ref(false)
const selectedMonth = ref('')
const selectedYear = ref(new Date().getFullYear())
const selectedDepartment = ref('')
const searchQuery = ref('')

const payrollForm = ref({
  month: '',
  year: new Date().getFullYear(),
  department: ''
})

// Computed
const months = computed(() => [
  { value: '01', label: 'Tháng 1' },
  { value: '02', label: 'Tháng 2' },
  { value: '03', label: 'Tháng 3' },
  { value: '04', label: 'Tháng 4' },
  { value: '05', label: 'Tháng 5' },
  { value: '06', label: 'Tháng 6' },
  { value: '07', label: 'Tháng 7' },
  { value: '08', label: 'Tháng 8' },
  { value: '09', label: 'Tháng 9' },
  { value: '10', label: 'Tháng 10' },
  { value: '11', label: 'Tháng 11' },
  { value: '12', label: 'Tháng 12' }
])

const filteredSalaries = computed(() => {
  let filtered = salaries.value

  if (selectedMonth.value) {
    filtered = filtered.filter(s => s.month === selectedMonth.value)
  }

  if (selectedDepartment.value) {
    filtered = filtered.filter(s => s.employee.department === selectedDepartment.value)
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(s => 
      s.employee.firstName.toLowerCase().includes(query) ||
      s.employee.lastName.toLowerCase().includes(query)
    )
  }

  return filtered
})

const totalEmployees = computed(() => employees.value.length)
const totalBaseSalary = computed(() => filteredSalaries.value.reduce((total, s) => total + s.baseSalary, 0))
const totalNetSalary = computed(() => filteredSalaries.value.reduce((total, s) => total + s.netSalary, 0))
const totalDeductions = computed(() => filteredSalaries.value.reduce((total, s) => total + s.deductions, 0))

// Mock data
onMounted(() => {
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

  // Mock salaries data
  salaries.value = [
    {
      id: '1',
      employee: employees.value[0],
      month: '12',
      year: 2024,
      baseSalary: 25000000,
      bonus: 2000000,
      deductions: 1500000,
      netSalary: 25500000,
      createdAt: '2024-12-01T00:00:00Z',
      updatedAt: '2024-12-01T00:00:00Z'
    },
    {
      id: '2',
      employee: employees.value[1],
      month: '12',
      year: 2024,
      baseSalary: 30000000,
      bonus: 3000000,
      deductions: 2000000,
      netSalary: 31000000,
      createdAt: '2024-12-01T00:00:00Z',
      updatedAt: '2024-12-01T00:00:00Z'
    }
  ]

  // Set default month
  selectedMonth.value = months.value[new Date().getMonth()].value
  payrollForm.value.month = selectedMonth.value
})

// Methods
const clearFilters = () => {
  searchQuery.value = ''
  selectedDepartment.value = ''
  selectedMonth.value = months.value[new Date().getMonth()].value
}

const calculatePayroll = async () => {
  isCalculating.value = true
  
  try {
    // TODO: Implement payroll calculation API
    console.log('Calculating payroll for:', payrollForm.value)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // TODO: Update salaries data
    showPayrollModal.value = false
  } catch (error) {
    console.error('Error calculating payroll:', error)
  } finally {
    isCalculating.value = false
  }
}

const exportPayroll = () => {
  // TODO: Implement export functionality
  console.log('Exporting payroll data')
}

const viewSalaryDetails = (salary: Salary) => {
  // TODO: Implement view salary details
  console.log('View salary details:', salary)
}

const editSalary = (salary: Salary) => {
  // TODO: Implement edit salary
  console.log('Edit salary:', salary)
}
</script> 