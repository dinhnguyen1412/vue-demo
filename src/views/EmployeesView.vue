<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="heading-1">Employee Management</h1>
          <p class="text-body mt-2">Manage your organization's workforce efficiently</p>
        </div>
        <div class="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <button @click="showFilters = !showFilters" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"></path>
            </svg>
            Filters
          </button>
          <router-link to="/employees/new" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Add Employee
          </router-link>
        </div>
      </div>

      <!-- Filters -->
      <div v-if="showFilters" class="card">
        <div class="grid-modern-3">
          <div>
            <label class="form-label">Department</label>
            <select v-model="filters.department" class="form-select">
              <option value="">All Departments</option>
              <option v-for="dept in departments" :key="dept.id" :value="dept.id">
                {{ dept.name }}
              </option>
            </select>
          </div>
          <div>
            <label class="form-label">Status</label>
            <select v-model="filters.status" class="form-select">
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="on_leave">On Leave</option>
            </select>
          </div>
          <div>
            <label class="form-label">Search</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Search employees..."
              class="form-input"
            >
          </div>
        </div>
        <div class="flex justify-end mt-4 space-x-3">
          <button @click="clearFilters" class="btn btn-secondary btn-sm hover:scale-105 transition-transform duration-300 ease-out">Clear</button>
          <button @click="applyFilters" class="btn btn-primary btn-sm hover:scale-105 transition-transform duration-300 ease-out">Apply</button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid-modern-4">
        <div class="card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-caption text-gray-500">Total Employees</p>
              <p class="heading-3 text-gray-900">{{ filteredEmployees.length }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-caption text-gray-500">Active</p>
              <p class="heading-3 text-gray-900">{{ activeEmployeesCount }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-caption text-gray-500">On Leave</p>
              <p class="heading-3 text-gray-900">{{ onLeaveCount }}</p>
            </div>
            <div class="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-caption text-gray-500">New This Month</p>
              <p class="heading-3 text-gray-900">{{ newThisMonthCount }}</p>
            </div>
            <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Employees Table -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="table-modern">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Position</th>
                <th>Status</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="employee in paginatedEmployees" :key="employee.id" class="hover:bg-gray-50">
                <td>
                  <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                      <span class="text-white font-semibold text-sm">{{ formatEmployeeId(employee.id) }}</span>
                    </div>
                    <div>
                      <p class="font-medium text-gray-900">{{ formatFullName(employee) }}</p>
                      <p class="text-sm text-gray-500">{{ employee.email }}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="badge badge-primary">{{ getDepartmentName(employee.departmentId) }}</span>
                </td>
                <td>
                  <p class="text-sm text-gray-900">{{ employee.position }}</p>
                  <p class="text-xs text-gray-500">ID: {{ employee.employeeId }}</p>
                </td>
                <td>
                  <span :class="getStatusBadgeClass(employee.status)" class="badge">
                    {{ formatStatus(employee.status) }}
                  </span>
                </td>
                <td>
                  <p class="font-medium text-gray-900">{{ formatCurrency(employee.salary) }}</p>
                  <p class="text-xs text-gray-500">{{ employee.employmentType }}</p>
                </td>
                <td>
                  <div class="flex items-center space-x-2">
                    <button @click="viewEmployee(employee)" class="p-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    </button>
                    <button @click="editEmployee(employee)" class="p-1 text-amber-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                    </button>
                    <button @click="deleteEmployee(employee)" class="p-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg">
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
            Showing {{ startIndex + 1 }} to {{ endIndex }} of {{ filteredEmployees.length }} results
          </div>
          <div class="flex items-center space-x-2">
            <button
              @click="currentPage--"
              :disabled="currentPage === 1"
              class="btn btn-secondary btn-sm"
              :class="{ 'opacity-50 cursor-not-allowed': currentPage === 1 }"
            >
              Previous
            </button>
            <span class="px-3 py-2 text-sm text-gray-700">
              Page {{ currentPage }} of {{ totalPages }}
            </span>
            <button
              @click="currentPage++"
              :disabled="currentPage === totalPages"
              class="btn btn-secondary btn-sm"
              :class="{ 'opacity-50 cursor-not-allowed': currentPage === totalPages }"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import { formatCurrency, formatFullName, formatEmployeeId } from '../utils/format'
import type { Employee, Department } from '../types'

const router = useRouter()

// State
const employees = ref<Employee[]>([])
const departments = ref<Department[]>([])
const showFilters = ref(false)
const currentPage = ref(1)
const itemsPerPage = 10

// Filters
const filters = ref({
  department: '',
  status: '',
  search: ''
})

// Mock data - replace with API calls
onMounted(() => {
  // Mock employees
  employees.value = [
    {
      id: '1',
      employeeId: 'EMP001',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      phone: '+1234567890',
      departmentId: '1',
      position: 'Software Engineer',
      salary: 75000,
      employmentType: 'full-time',
      status: 'active',
      hireDate: '2023-01-15',
      managerId: undefined,
      createdAt: '2023-01-15',
      updatedAt: '2023-01-15'
    },
    {
      id: '2',
      employeeId: 'EMP002',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@company.com',
      phone: '+1234567891',
      departmentId: '2',
      position: 'Marketing Manager',
      salary: 85000,
      employmentType: 'full-time',
      status: 'active',
      hireDate: '2022-08-20',
      managerId: undefined,
      createdAt: '2022-08-20',
      updatedAt: '2022-08-20'
    },
    {
      id: '3',
      employeeId: 'EMP003',
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike.johnson@company.com',
      phone: '+1234567892',
      departmentId: '1',
      position: 'Senior Developer',
      salary: 95000,
      employmentType: 'full-time',
      status: 'on_leave',
      hireDate: '2021-12-10',
      managerId: undefined,
      createdAt: '2021-12-10',
      updatedAt: '2021-12-10'
    }
  ]

  // Mock departments
  departments.value = [
    { id: '1', name: 'Engineering', description: 'Software development team', budget: 500000, managerId: '1' },
    { id: '2', name: 'Marketing', description: 'Marketing and communications', budget: 300000, managerId: '2' },
    { id: '3', name: 'Sales', description: 'Sales and business development', budget: 400000, managerId: undefined }
  ]
})

// Computed properties
const filteredEmployees = computed(() => {
  let filtered = employees.value

  if (filters.value.department) {
    filtered = filtered.filter(emp => emp.departmentId === filters.value.department)
  }

  if (filters.value.status) {
    filtered = filtered.filter(emp => emp.status === filters.value.status)
  }

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(emp => 
      emp.firstName.toLowerCase().includes(search) ||
      emp.lastName.toLowerCase().includes(search) ||
      emp.email.toLowerCase().includes(search) ||
      emp.employeeId.toLowerCase().includes(search)
    )
  }

  return filtered
})

const totalPages = computed(() => Math.ceil(filteredEmployees.value.length / itemsPerPage))
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage)
const endIndex = computed(() => Math.min(startIndex.value + itemsPerPage, filteredEmployees.value.length))

const paginatedEmployees = computed(() => {
  return filteredEmployees.value.slice(startIndex.value, endIndex.value)
})

const activeEmployeesCount = computed(() => 
  filteredEmployees.value.filter(emp => emp.status === 'active').length
)

const onLeaveCount = computed(() => 
  filteredEmployees.value.filter(emp => emp.status === 'on_leave').length
)

const newThisMonthCount = computed(() => {
  const thisMonth = new Date().getMonth()
  const thisYear = new Date().getFullYear()
  return filteredEmployees.value.filter(emp => {
    const hireDate = new Date(emp.hireDate)
    return hireDate.getMonth() === thisMonth && hireDate.getFullYear() === thisYear
  }).length
})

// Methods
const getDepartmentName = (departmentId: string) => {
  const dept = departments.value.find(d => d.id === departmentId)
  return dept ? dept.name : 'Unknown'
}

const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case 'active':
      return 'badge-success'
    case 'inactive':
      return 'badge-danger'
    case 'on_leave':
      return 'badge-warning'
    default:
      return 'badge-primary'
  }
}

const formatStatus = (status: string) => {
  return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())
}

const clearFilters = () => {
  filters.value = {
    department: '',
    status: '',
    search: ''
  }
  currentPage.value = 1
}

const applyFilters = () => {
  currentPage.value = 1
}

const viewEmployee = (employee: Employee) => {
  router.push(`/employees/${employee.id}`)
}

const editEmployee = (employee: Employee) => {
  router.push(`/employees/${employee.id}/edit`)
}

const deleteEmployee = (employee: Employee) => {
  if (confirm(`Are you sure you want to delete ${formatFullName(employee)}?`)) {
    // TODO: Implement delete API call
    employees.value = employees.value.filter(emp => emp.id !== employee.id)
  }
}
</script> 