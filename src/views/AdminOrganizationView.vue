<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="heading-1">Cấu trúc tổ chức</h1>
          <p class="text-body mt-2">Quản lý cấu trúc tổ chức và phân cấp</p>
        </div>
        <div class="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <button @click="showCreateDivision = true" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Thêm bộ phận
          </button>
        </div>
      </div>

      <!-- Organization Chart -->
      <div class="card">
        <div class="flex items-center justify-between mb-6">
          <h3 class="heading-3">Sơ đồ tổ chức</h3>
          <div class="flex items-center space-x-2">
            <button @click="viewMode = 'chart'" :class="['btn btn-sm', viewMode === 'chart' ? 'btn-primary' : 'btn-secondary']">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
              </svg>
              Sơ đồ
            </button>
            <button @click="viewMode = 'list'" :class="['btn btn-sm', viewMode === 'list' ? 'btn-primary' : 'btn-secondary']">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
              </svg>
              Danh sách
            </button>
          </div>
        </div>

        <!-- Chart View -->
        <div v-if="viewMode === 'chart'" class="space-y-8">
          <!-- CEO Level -->
          <div class="text-center">
            <div class="inline-block p-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl text-white shadow-lg">
              <div class="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </div>
              <h4 class="font-semibold text-lg">CEO</h4>
              <p class="text-primary-100 text-sm">John Smith</p>
            </div>
          </div>

          <!-- Department Level -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="dept in departments" :key="dept.id" class="text-center">
              <div class="inline-block p-4 bg-white border-2 border-gray-200/60 rounded-2xl shadow-soft hover:border-primary-300/80 transition-all duration-300 ease-out hover:scale-105">
                <div class="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg class="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <h4 class="font-semibold text-gray-900">{{ dept.name }}</h4>
                <p class="text-gray-600 text-sm">{{ dept.managerName }}</p>
                <p class="text-primary-600 text-xs font-medium">{{ dept.employeeCount }} nhân viên</p>
              </div>
            </div>
          </div>

          <!-- Division Level -->
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div v-for="division in divisions" :key="division.id" class="text-center">
              <div class="inline-block p-3 bg-gray-50 border border-gray-200/60 rounded-xl hover:border-gray-300/80 transition-all duration-300 ease-out hover:scale-105">
                <div class="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg class="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <h5 class="font-medium text-gray-900 text-sm">{{ division.name }}</h5>
                <p class="text-gray-600 text-xs">{{ division.employeeCount }} nhân viên</p>
              </div>
            </div>
          </div>
        </div>

        <!-- List View -->
        <div v-else class="space-y-4">
          <div v-for="dept in departments" :key="dept.id" class="border border-gray-200/60 rounded-xl p-4 hover:border-primary-300/80 transition-all duration-300 ease-out">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">{{ dept.name }}</h4>
                  <p class="text-gray-600 text-sm">{{ dept.description }}</p>
                  <p class="text-primary-600 text-xs font-medium">{{ dept.employeeCount }} nhân viên</p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-gray-900 font-medium">{{ dept.managerName }}</p>
                <p class="text-gray-600 text-sm">Quản lý</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistics -->
      <div class="grid-modern-3">
        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-primary-100 text-primary-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng phòng ban</p>
              <p class="text-2xl font-bold text-gray-900">{{ departments.length }}</p>
            </div>
          </div>
        </div>

        <div class="card-hover">
          <div class="flex items-center">
            <div class="p-3 rounded-xl bg-green-100 text-green-600">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng bộ phận</p>
              <p class="text-2xl font-bold text-gray-900">{{ divisions.length }}</p>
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
      </div>
    </div>

    <!-- Create Division Modal -->
    <div v-if="showCreateDivision" class="fixed inset-0 z-50 overflow-y-auto">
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
                <h3 class="text-lg leading-6 font-medium text-gray-900">Thêm bộ phận mới</h3>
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
                    <label class="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
                    <textarea v-model="divisionForm.description" rows="3" class="form-input" placeholder="Nhập mô tả bộ phận"></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button @click="saveDivision" class="btn btn-primary hover:scale-105 transition-transform duration-300 ease-out">
              Tạo
            </button>
            <button @click="showCreateDivision = false" class="btn btn-secondary hover:scale-105 transition-transform duration-300 ease-out">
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
const viewMode = ref<'chart' | 'list'>('chart')

const divisionForm = ref({
  name: '',
  departmentId: '',
  description: ''
})

// Mock data
const departments = ref([
  {
    id: '1',
    name: 'Kỹ thuật',
    description: 'Phòng phát triển phần mềm và công nghệ',
    managerName: 'John Doe',
    employeeCount: 45
  },
  {
    id: '2',
    name: 'Marketing',
    description: 'Phòng tiếp thị và truyền thông',
    managerName: 'Jane Smith',
    employeeCount: 25
  },
  {
    id: '3',
    name: 'Nhân sự',
    description: 'Phòng quản lý nhân sự và tuyển dụng',
    managerName: 'Mike Johnson',
    employeeCount: 15
  },
  {
    id: '4',
    name: 'Tài chính',
    description: 'Phòng kế toán và tài chính',
    managerName: 'Sarah Wilson',
    employeeCount: 20
  },
  {
    id: '5',
    name: 'Kinh doanh',
    description: 'Phòng kinh doanh và bán hàng',
    managerName: 'David Brown',
    employeeCount: 35
  }
])

const divisions = ref([
  {
    id: '1',
    name: 'Frontend',
    departmentId: '1',
    employeeCount: 15
  },
  {
    id: '2',
    name: 'Backend',
    departmentId: '1',
    employeeCount: 20
  },
  {
    id: '3',
    name: 'DevOps',
    departmentId: '1',
    employeeCount: 10
  },
  {
    id: '4',
    name: 'Digital Marketing',
    departmentId: '2',
    employeeCount: 12
  },
  {
    id: '5',
    name: 'Content Creation',
    departmentId: '2',
    employeeCount: 8
  },
  {
    id: '6',
    name: 'Tuyển dụng',
    departmentId: '3',
    employeeCount: 8
  },
  {
    id: '7',
    name: 'Kế toán',
    departmentId: '4',
    employeeCount: 12
  },
  {
    id: '8',
    name: 'Bán hàng',
    departmentId: '5',
    employeeCount: 25
  }
])

// Computed
const totalEmployees = computed(() => 
  departments.value.reduce((sum, dept) => sum + dept.employeeCount, 0)
)

// Methods
const saveDivision = () => {
  if (divisionForm.value.name && divisionForm.value.departmentId) {
    const newDivision = {
      id: Date.now().toString(),
      name: divisionForm.value.name,
      departmentId: divisionForm.value.departmentId,
      employeeCount: 0
    }
    divisions.value.push(newDivision)
    
    // Update department employee count
    const dept = departments.value.find(d => d.id === divisionForm.value.departmentId)
    if (dept) {
      dept.employeeCount += 1
    }
    
    showCreateDivision.value = false
    divisionForm.value = { name: '', departmentId: '', description: '' }
  }
}

onMounted(() => {
  console.log('Admin Organization view mounted')
})
</script>
