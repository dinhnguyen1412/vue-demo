<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Hồ sơ cá nhân</h1>
        <p class="mt-2 text-sm text-gray-700">Quản lý thông tin cá nhân và tài khoản</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Profile Card -->
        <div class="lg:col-span-1">
          <div class="card">
            <div class="text-center">
              <div class="mx-auto h-32 w-32 rounded-full bg-primary-100 flex items-center justify-center mb-4">
                <div v-if="profile.avatar" class="h-32 w-32 rounded-full overflow-hidden">
                  <img :src="profile.avatar" :alt="profile.fullName" class="h-full w-full object-cover" />
                </div>
                <div v-else class="text-6xl font-bold text-primary-600">
                  {{ profile.fullName.charAt(0).toUpperCase() }}
                </div>
              </div>
              
              <h2 class="text-xl font-semibold text-gray-900">{{ profile.fullName }}</h2>
              <p class="text-gray-500">{{ profile.position }}</p>
              <p class="text-sm text-gray-400">{{ profile.department }}</p>
              
              <div class="mt-4">
                <button @click="showAvatarUpload = true" class="btn-secondary w-full">
                  <CameraIcon class="w-4 h-4 mr-2" />
                  Thay đổi ảnh
                </button>
              </div>
            </div>
            
            <div class="mt-6 border-t border-gray-200 pt-6">
              <div class="space-y-3">
                <div class="flex items-center text-sm">
                  <EnvelopeIcon class="w-4 h-4 text-gray-400 mr-3" />
                  <span class="text-gray-900">{{ profile.email }}</span>
                </div>
                <div class="flex items-center text-sm">
                  <PhoneIcon class="w-4 h-4 text-gray-400 mr-3" />
                  <span class="text-gray-900">{{ profile.phone }}</span>
                </div>
                <div class="flex items-center text-sm">
                  <MapPinIcon class="w-4 h-4 text-gray-400 mr-3" />
                  <span class="text-gray-900">{{ profile.address }}</span>
                </div>
                <div class="flex items-center text-sm">
                  <CalendarIcon class="w-4 h-4 text-gray-400 mr-3" />
                  <span class="text-gray-900">Ngày vào làm: {{ formatDate(profile.hireDate) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Profile Details -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Personal Information -->
          <div class="card">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-medium text-gray-900">Thông tin cá nhân</h3>
              <button @click="editPersonalInfo = !editPersonalInfo" class="btn-secondary">
                <PencilIcon class="w-4 h-4 mr-2" />
                {{ editPersonalInfo ? 'Hủy' : 'Chỉnh sửa' }}
              </button>
            </div>
            
            <form v-if="editPersonalInfo" @submit.prevent="savePersonalInfo" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="form-label">Họ và tên</label>
                  <input v-model="editForm.fullName" type="text" class="form-input" required />
                </div>
                <div>
                  <label class="form-label">Ngày sinh</label>
                  <input v-model="editForm.birthDate" type="date" class="form-input" required />
                </div>
              </div>
              
              <div>
                <label class="form-label">Địa chỉ</label>
                <textarea v-model="editForm.address" rows="3" class="form-input" required></textarea>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="form-label">Số điện thoại</label>
                  <input v-model="editForm.phone" type="tel" class="form-input" required />
                </div>
                <div>
                  <label class="form-label">Email cá nhân</label>
                  <input v-model="editForm.personalEmail" type="email" class="form-input" />
                </div>
              </div>
              
              <div class="flex justify-end space-x-3">
                <button type="button" @click="editPersonalInfo = false" class="btn-secondary">
                  Hủy
                </button>
                <button type="submit" class="btn-primary">
                  Lưu thay đổi
                </button>
              </div>
            </form>
            
            <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="form-label">Họ và tên</label>
                <p class="text-gray-900">{{ profile.fullName }}</p>
              </div>
              <div>
                <label class="form-label">Ngày sinh</label>
                <p class="text-gray-900">{{ formatDate(profile.birthDate) }}</p>
              </div>
              <div>
                <label class="form-label">Địa chỉ</label>
                <p class="text-gray-900">{{ profile.address }}</p>
              </div>
              <div>
                <label class="form-label">Số điện thoại</label>
                <p class="text-gray-900">{{ profile.phone }}</p>
              </div>
              <div>
                <label class="form-label">Email cá nhân</label>
                <p class="text-gray-900">{{ profile.personalEmail || 'Chưa cập nhật' }}</p>
              </div>
            </div>
          </div>

          <!-- Work Information -->
          <div class="card">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Thông tin công việc</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="form-label">Mã nhân viên</label>
                <p class="text-gray-900">{{ profile.employeeId }}</p>
              </div>
              <div>
                <label class="form-label">Phòng ban</label>
                <p class="text-gray-900">{{ profile.department }}</p>
              </div>
              <div>
                <label class="form-label">Chức vụ</label>
                <p class="text-gray-900">{{ profile.position }}</p>
              </div>
              <div>
                <label class="form-label">Ngày vào làm</label>
                <p class="text-gray-900">{{ formatDate(profile.hireDate) }}</p>
              </div>
              <div>
                <label class="form-label">Trạng thái</label>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {{ profile.status }}
                </span>
              </div>
              <div>
                <label class="form-label">Loại hợp đồng</label>
                <p class="text-gray-900">{{ profile.contractType }}</p>
              </div>
            </div>
          </div>

          <!-- Change Password -->
          <div class="card">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Thay đổi mật khẩu</h3>
            <form @submit.prevent="changePassword" class="space-y-4">
              <div>
                <label class="form-label">Mật khẩu hiện tại</label>
                <input v-model="passwordForm.currentPassword" type="password" class="form-input" required />
              </div>
              
              <div>
                <label class="form-label">Mật khẩu mới</label>
                <input v-model="passwordForm.newPassword" type="password" class="form-input" required />
              </div>
              
              <div>
                <label class="form-label">Xác nhận mật khẩu mới</label>
                <input v-model="passwordForm.confirmPassword" type="password" class="form-input" required />
              </div>
              
              <div class="flex justify-end">
                <button type="submit" class="btn-primary">
                  Thay đổi mật khẩu
                </button>
              </div>
            </form>
          </div>

          <!-- Emergency Contact -->
          <div class="card">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-medium text-gray-900">Liên hệ khẩn cấp</h3>
              <button @click="editEmergencyContact = !editEmergencyContact" class="btn-secondary">
                <PencilIcon class="w-4 h-4 mr-2" />
                {{ editEmergencyContact ? 'Hủy' : 'Chỉnh sửa' }}
              </button>
            </div>
            
            <form v-if="editEmergencyContact" @submit.prevent="saveEmergencyContact" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="form-label">Họ và tên</label>
                  <input v-model="emergencyForm.name" type="text" class="form-input" required />
                </div>
                <div>
                  <label class="form-label">Mối quan hệ</label>
                  <input v-model="emergencyForm.relationship" type="text" class="form-input" required />
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="form-label">Số điện thoại</label>
                  <input v-model="emergencyForm.phone" type="tel" class="form-input" required />
                </div>
                <div>
                  <label class="form-label">Email</label>
                  <input v-model="emergencyForm.email" type="email" class="form-input" />
                </div>
              </div>
              
              <div class="flex justify-end space-x-3">
                <button type="button" @click="editEmergencyContact = false" class="btn-secondary">
                  Hủy
                </button>
                <button type="submit" class="btn-primary">
                  Lưu thay đổi
                </button>
              </div>
            </form>
            
            <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="form-label">Họ và tên</label>
                <p class="text-gray-900">{{ emergencyContact.name }}</p>
              </div>
              <div>
                <label class="form-label">Mối quan hệ</label>
                <p class="text-gray-900">{{ emergencyContact.relationship }}</p>
              </div>
              <div>
                <label class="form-label">Số điện thoại</label>
                <p class="text-gray-900">{{ emergencyContact.phone }}</p>
              </div>
              <div>
                <label class="form-label">Email</label>
                <p class="text-gray-900">{{ emergencyContact.email || 'Chưa cập nhật' }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Avatar Upload Modal -->
      <div v-if="showAvatarUpload" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div class="fixed inset-0 transition-opacity" aria-hidden="true">
            <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
          </div>
          
          <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div class="sm:flex sm:items-start">
                <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
                  <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Thay đổi ảnh đại diện</h3>
                  <div class="space-y-4">
                    <div>
                      <label class="form-label">Chọn ảnh</label>
                      <input type="file" accept="image/*" @change="handleAvatarChange" class="form-input" />
                    </div>
                    <div v-if="avatarPreview" class="text-center">
                      <img :src="avatarPreview" alt="Preview" class="mx-auto h-32 w-32 rounded-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button @click="uploadAvatar" class="btn-primary sm:ml-3 sm:w-auto">
                Tải lên
              </button>
              <button @click="showAvatarUpload = false" class="btn-secondary sm:w-auto">
                Hủy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MainLayout from '../layouts/MainLayout.vue'
import {
  CameraIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
  PencilIcon
} from '@heroicons/vue/24/outline'

// Profile data
const profile = ref({
  fullName: 'Nguyễn Văn A',
  position: 'Senior Developer',
  department: 'IT Department',
  email: 'nguyenvana@company.com',
  phone: '090-123-4567',
  address: '123 Đường ABC, Quận 1, TP.HCM',
  hireDate: '2022-01-15',
  avatar: null,
  employeeId: 'EMP001',
  status: 'Đang làm việc',
  contractType: 'Chính thức',
  birthDate: '1990-05-15',
  personalEmail: 'nguyenvana@gmail.com'
})

// Emergency contact
const emergencyContact = ref({
  name: 'Nguyễn Thị B',
  relationship: 'Vợ',
  phone: '090-987-6543',
  email: 'nguyenthib@gmail.com'
})

// Form states
const editPersonalInfo = ref(false)
const editEmergencyContact = ref(false)
const showAvatarUpload = ref(false)
const avatarPreview = ref('')

// Edit forms
const editForm = ref({
  fullName: profile.value.fullName,
  birthDate: profile.value.birthDate,
  address: profile.value.address,
  phone: profile.value.phone,
  personalEmail: profile.value.personalEmail
})

const emergencyForm = ref({
  name: emergencyContact.value.name,
  relationship: emergencyContact.value.relationship,
  phone: emergencyContact.value.phone,
  email: emergencyContact.value.email
})

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('vi-VN')
}

const savePersonalInfo = () => {
  // TODO: Implement save personal info
  console.log('Save personal info:', editForm.value)
  Object.assign(profile.value, editForm.value)
  editPersonalInfo.value = false
}

const saveEmergencyContact = () => {
  // TODO: Implement save emergency contact
  console.log('Save emergency contact:', emergencyForm.value)
  Object.assign(emergencyContact.value, emergencyForm.value)
  editEmergencyContact.value = false
}

const changePassword = () => {
  // TODO: Implement change password
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    alert('Mật khẩu xác nhận không khớp!')
    return
  }
  console.log('Change password:', passwordForm.value)
  passwordForm.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
}

const handleAvatarChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    const file = target.files[0]
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

const uploadAvatar = () => {
  // TODO: Implement avatar upload
  console.log('Upload avatar')
  if (avatarPreview.value) {
    profile.value.avatar = avatarPreview.value
  }
  showAvatarUpload.value = false
  avatarPreview.value = ''
}
</script> 