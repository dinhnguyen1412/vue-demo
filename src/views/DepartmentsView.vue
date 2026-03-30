<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Quản lý Phòng ban</h1>
          <p class="mt-2 text-sm text-gray-700">Quản lý cấu trúc tổ chức và phòng ban</p>
        </div>
        <div class="mt-4 sm:mt-0">
          <button @click="showAddModal = true" class="btn-primary">
            <PlusIcon class="w-4 h-4 mr-2" />
            Thêm phòng ban
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <BuildingOfficeIcon class="w-5 h-5 text-primary-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng phòng ban</p>
              <p class="text-2xl font-semibold text-gray-900">{{ departments.length }}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
                <UsersIcon class="w-5 h-5 text-success-600" />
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
              <div class="w-8 h-8 bg-warning-100 rounded-lg flex items-center justify-center">
                <CurrencyDollarIcon class="w-5 h-5 text-warning-600" />
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng ngân sách</p>
              <p class="text-2xl font-semibold text-gray-900">{{ formatCurrency(totalBudget) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Departments Table -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phòng ban
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Số nhân viên
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngân sách
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quản lý
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="dept in departments" :key="dept.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <div class="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                        <BuildingOfficeIcon class="w-5 h-5 text-primary-600" />
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ dept.name }}</div>
                      <div class="text-sm text-gray-500">{{ dept.description }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">{{ dept.employeeCount }} nhân viên</div>
                  <div class="text-sm text-gray-500">
                    {{ ((dept.employeeCount / totalEmployees) * 100).toFixed(1) }}% tổng số
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">{{ formatCurrency(dept.budget) }}</div>
                  <div class="text-sm text-gray-500">
                    {{ ((dept.budget / totalBudget) * 100).toFixed(1) }}% ngân sách
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ dept.managerName || 'Chưa có' }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex space-x-2">
                    <button @click="viewDepartment(dept)" class="text-primary-600 hover:text-primary-900">
                      <EyeIcon class="w-4 h-4" />
                    </button>
                    <button @click="editDepartment(dept)" class="text-warning-600 hover:text-warning-900">
                      <PencilIcon class="w-4 h-4" />
                    </button>
                    <button @click="deleteDepartment(dept)" class="text-danger-600 hover:text-danger-900">
                      <TrashIcon class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add/Edit Department Modal -->
      <div v-if="showAddModal || showEditModal" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
          
          <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <form @submit.prevent="handleSubmit">
              <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div class="sm:flex sm:items-start">
                  <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
                      {{ showEditModal ? 'Chỉnh sửa phòng ban' : 'Thêm phòng ban mới' }}
                    </h3>
                    
                    <div class="space-y-4">
                      <div>
                        <label class="form-label">Tên phòng ban</label>
                        <input
                          v-model="form.name"
                          type="text"
                          required
                          class="form-input"
                          placeholder="Nhập tên phòng ban"
                        />
                      </div>
                      
                      <div>
                        <label class="form-label">Mô tả</label>
                        <textarea
                          v-model="form.description"
                          rows="3"
                          class="form-input"
                          placeholder="Mô tả phòng ban"
                        ></textarea>
                      </div>
                      
                      <div>
                        <label class="form-label">Ngân sách</label>
                        <input
                          v-model="form.budget"
                          type="number"
                          required
                          class="form-input"
                          placeholder="Nhập ngân sách"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="submit"
                  class="btn-primary sm:ml-3 sm:w-auto"
                >
                  {{ showEditModal ? 'Cập nhật' : 'Thêm mới' }}
                </button>
                <button
                  type="button"
                  @click="closeModal"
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
import { formatCurrency } from '../utils/format'
import type { Department } from '../types'
import MainLayout from '../layouts/MainLayout.vue'
import {
  PlusIcon,
  BuildingOfficeIcon,
  UsersIcon,
  CurrencyDollarIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/vue/24/outline'

// State
const departments = ref<Department[]>([])
const showAddModal = ref(false)
const showEditModal = ref(false)
const editingDepartment = ref<Department | null>(null)

const form = ref({
  name: '',
  description: '',
  budget: 0
})

// Computed
const totalEmployees = computed(() => {
  return departments.value.reduce((total, dept) => total + dept.employeeCount, 0)
})

const totalBudget = computed(() => {
  return departments.value.reduce((total, dept) => total + dept.budget, 0)
})

// Mock data
onMounted(() => {
  departments.value = [
    {
      id: '1',
      name: 'IT',
      description: 'Công nghệ thông tin',
      budget: 500000000,
      employeeCount: 45,
      managerName: 'Nguyễn Văn A',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      name: 'HR',
      description: 'Nhân sự',
      budget: 200000000,
      employeeCount: 12,
      managerName: 'Trần Thị B',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '3',
      name: 'Sales',
      description: 'Kinh doanh',
      budget: 800000000,
      employeeCount: 38,
      managerName: 'Lê Văn C',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00Z'
    },
    {
      id: '4',
      name: 'Marketing',
      description: 'Tiếp thị',
      budget: 400000000,
      employeeCount: 25,
      managerName: 'Phạm Thị D',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ]
})

// Methods
const openAddModal = () => {
  showAddModal.value = true
  resetForm()
}

const openEditModal = (dept: Department) => {
  editingDepartment.value = dept
  form.value = {
    name: dept.name,
    description: dept.description,
    budget: dept.budget
  }
  showEditModal.value = true
}

const closeModal = () => {
  showAddModal.value = false
  showEditModal.value = false
  editingDepartment.value = null
  resetForm()
}

const resetForm = () => {
  form.value = {
    name: '',
    description: '',
    budget: 0
  }
}

const handleSubmit = () => {
  if (showEditModal.value && editingDepartment.value) {
    // Update existing department
    const index = departments.value.findIndex(d => d.id === editingDepartment.value!.id)
    if (index !== -1) {
      departments.value[index] = {
        ...departments.value[index],
        name: form.value.name,
        description: form.value.description,
        budget: form.value.budget,
        updatedAt: new Date().toISOString()
      }
    }
  } else {
    // Add new department
    const newDept: Department = {
      id: Date.now().toString(),
      name: form.value.name,
      description: form.value.description,
      budget: form.value.budget,
      employeeCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    departments.value.push(newDept)
  }
  
  closeModal()
}

const viewDepartment = (dept: Department) => {
  // TODO: Implement view department details
  console.log('View department:', dept)
}

const editDepartment = (dept: Department) => {
  openEditModal(dept)
}

const deleteDepartment = (dept: Department) => {
  if (confirm(`Bạn có chắc chắn muốn xóa phòng ban ${dept.name}?`)) {
    const index = departments.value.findIndex(d => d.id === dept.id)
    if (index !== -1) {
      departments.value.splice(index, 1)
    }
  }
}
</script> 