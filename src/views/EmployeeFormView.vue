<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">
            {{ isEditing ? 'Chỉnh sửa Nhân viên' : 'Thêm Nhân viên mới' }}
          </h1>
          <p class="mt-2 text-sm text-gray-700">
            {{ isEditing ? 'Cập nhật thông tin nhân viên' : 'Nhập thông tin nhân viên mới' }}
          </p>
        </div>
        <router-link to="/employees" class="btn-secondary">
          <ArrowLeftIcon class="w-4 h-4 mr-2" />
          Quay lại
        </router-link>
      </div>

      <!-- Employee Form -->
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Personal Information -->
          <div class="card">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Thông tin cá nhân</h3>
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="form-label">Họ *</label>
                  <input
                    v-model="form.firstName"
                    type="text"
                    required
                    class="form-input"
                    placeholder="Nhập họ"
                  />
                </div>
                <div>
                  <label class="form-label">Tên *</label>
                  <input
                    v-model="form.lastName"
                    type="text"
                    required
                    class="form-input"
                    placeholder="Nhập tên"
                  />
                </div>
              </div>
              
              <div>
                <label class="form-label">Email *</label>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  class="form-input"
                  placeholder="email@company.com"
                />
              </div>
              
              <div>
                <label class="form-label">Số điện thoại *</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  required
                  class="form-input"
                  placeholder="0123456789"
                />
              </div>
              
              <div>
                <label class="form-label">Ngày sinh</label>
                <input
                  v-model="form.dateOfBirth"
                  type="date"
                  class="form-input"
                />
              </div>
            </div>
          </div>

          <!-- Employment Information -->
          <div class="card">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Thông tin công việc</h3>
            <div class="space-y-4">
              <div>
                <label class="form-label">Mã nhân viên *</label>
                <input
                  v-model="form.employeeId"
                  type="text"
                  required
                  class="form-input"
                  placeholder="001"
                />
              </div>
              
              <div>
                <label class="form-label">Phòng ban *</label>
                <select v-model="form.department" required class="form-input">
                  <option value="">Chọn phòng ban</option>
                  <option v-for="dept in departments" :key="dept.id" :value="dept.name">
                    {{ dept.name }}
                  </option>
                </select>
              </div>
              
              <div>
                <label class="form-label">Chức vụ *</label>
                <input
                  v-model="form.position"
                  type="text"
                  required
                  class="form-input"
                  placeholder="Software Engineer"
                />
              </div>
              
              <div>
                <label class="form-label">Ngày vào làm *</label>
                <input
                  v-model="form.hireDate"
                  type="date"
                  required
                  class="form-input"
                />
              </div>
              
              <div>
                <label class="form-label">Lương cơ bản *</label>
                <input
                  v-model.number="form.salary"
                  type="number"
                  required
                  min="0"
                  step="1000000"
                  class="form-input"
                  placeholder="25000000"
                />
              </div>
              
              <div>
                <label class="form-label">Trạng thái *</label>
                <select v-model="form.status" required class="form-input">
                  <option value="active">Đang làm việc</option>
                  <option value="inactive">Tạm nghỉ</option>
                  <option value="terminated">Đã nghỉ việc</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Address Information -->
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Địa chỉ</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="form-label">Đường/Phố</label>
              <input
                v-model="form.address.street"
                type="text"
                class="form-input"
                placeholder="123 Đường ABC"
              />
            </div>
            <div>
              <label class="form-label">Thành phố</label>
              <input
                v-model="form.address.city"
                type="text"
                class="form-input"
                placeholder="Hà Nội"
              />
            </div>
            <div>
              <label class="form-label">Tỉnh/Thành</label>
              <input
                v-model="form.address.state"
                type="text"
                class="form-input"
                placeholder="Hà Nội"
              />
            </div>
            <div>
              <label class="form-label">Mã bưu điện</label>
              <input
                v-model="form.address.zipCode"
                type="text"
                class="form-input"
                placeholder="10000"
              />
            </div>
            <div class="md:col-span-2">
              <label class="form-label">Quốc gia</label>
              <input
                v-model="form.address.country"
                type="text"
                class="form-input"
                placeholder="Việt Nam"
              />
            </div>
          </div>
        </div>

        <!-- Emergency Contact -->
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Liên hệ khẩn cấp</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="form-label">Họ tên</label>
              <input
                v-model="form.emergencyContact.name"
                type="text"
                class="form-input"
                placeholder="Nguyễn Thị B"
              />
            </div>
            <div>
              <label class="form-label">Mối quan hệ</label>
              <input
                v-model="form.emergencyContact.relationship"
                type="text"
                class="form-input"
                placeholder="Vợ/Chồng/Cha/Mẹ"
              />
            </div>
            <div>
              <label class="form-label">Số điện thoại</label>
              <input
                v-model="form.emergencyContact.phone"
                type="tel"
                class="form-input"
                placeholder="0987654321"
              />
            </div>
          </div>
        </div>

        <!-- Form Actions -->
        <div class="flex justify-end space-x-3">
          <router-link to="/employees" class="btn-secondary">
            Hủy
          </router-link>
          <button type="submit" class="btn-primary" :disabled="isSubmitting">
            <span v-if="isSubmitting">Đang lưu...</span>
            <span v-else>{{ isEditing ? 'Cập nhật' : 'Thêm nhân viên' }}</span>
          </button>
        </div>
      </form>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import type { Employee, Department } from '../types'
import MainLayout from '../layouts/MainLayout.vue'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'

const router = useRouter()
const route = useRoute()

// State
const isSubmitting = ref(false)
const departments = ref<Department[]>([])
const isEditing = computed(() => route.params.id !== 'new')

// Form data
const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  employeeId: '',
  department: '',
  position: '',
  hireDate: '',
  salary: 0,
  status: 'active',
  address: {
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Việt Nam'
  },
  emergencyContact: {
    name: '',
    relationship: '',
    phone: ''
  }
})

// Mock departments data
onMounted(() => {
  departments.value = [
    { id: '1', name: 'IT', description: 'Công nghệ thông tin', budget: 500000000, employeeCount: 45, createdAt: '2020-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
    { id: '2', name: 'HR', description: 'Nhân sự', budget: 200000000, employeeCount: 12, createdAt: '2020-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
    { id: '3', name: 'Finance', description: 'Tài chính', budget: 300000000, employeeCount: 8, createdAt: '2020-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
    { id: '4', name: 'Marketing', description: 'Tiếp thị', budget: 400000000, employeeCount: 15, createdAt: '2020-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' }
  ]

  // If editing, load employee data
  if (isEditing.value) {
    // TODO: Load employee data from API
    console.log('Loading employee data for ID:', route.params.id)
  }
})

// Methods
const handleSubmit = async () => {
  isSubmitting.value = true
  
  try {
    // TODO: Implement API call to save employee
    console.log('Saving employee:', form)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Redirect to employees list
    router.push('/employees')
  } catch (error) {
    console.error('Error saving employee:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script> 