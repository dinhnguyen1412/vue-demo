<template>
  <MainLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Cài đặt hệ thống</h1>
        <p class="mt-2 text-sm text-gray-700">Quản lý cài đặt và cấu hình hệ thống</p>
      </div>

      <!-- Settings Tabs -->
      <div class="border-b border-gray-200">
        <nav class="-mb-px flex space-x-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              activeTab === tab.id
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <!-- General Settings -->
      <div v-if="activeTab === 'general'" class="space-y-6">
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Cài đặt chung</h3>
          <div class="space-y-4">
            <div>
              <label class="form-label">Tên công ty</label>
              <input v-model="generalSettings.companyName" type="text" class="form-input" />
            </div>
            
            <div>
              <label class="form-label">Địa chỉ</label>
              <textarea v-model="generalSettings.address" rows="3" class="form-input"></textarea>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="form-label">Số điện thoại</label>
                <input v-model="generalSettings.phone" type="tel" class="form-input" />
              </div>
              <div>
                <label class="form-label">Email</label>
                <input v-model="generalSettings.email" type="email" class="form-input" />
              </div>
            </div>
            
            <div>
              <label class="form-label">Website</label>
              <input v-model="generalSettings.website" type="url" class="form-input" />
            </div>
          </div>
        </div>

        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Cài đặt ngôn ngữ và múi giờ</h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="form-label">Ngôn ngữ</label>
              <select v-model="generalSettings.language" class="form-input">
                <option value="vi">Tiếng Việt</option>
                <option value="en">English</option>
                <option value="zh">中文</option>
              </select>
            </div>
            <div>
              <label class="form-label">Múi giờ</label>
              <select v-model="generalSettings.timezone" class="form-input">
                <option value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh (GMT+7)</option>
                <option value="UTC">UTC (GMT+0)</option>
                <option value="America/New_York">America/New_York (GMT-5)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- HR Settings -->
      <div v-if="activeTab === 'hr'" class="space-y-6">
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Cài đặt nhân sự</h3>
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="form-label">Số ngày nghỉ phép năm tối đa</label>
                <input v-model="hrSettings.maxAnnualLeave" type="number" class="form-input" />
              </div>
              <div>
                <label class="form-label">Số ngày nghỉ ốm tối đa</label>
                <input v-model="hrSettings.maxSickLeave" type="number" class="form-input" />
              </div>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="form-label">Giờ làm việc tiêu chuẩn</label>
                <input v-model="hrSettings.standardWorkHours" type="number" class="form-input" />
              </div>
              <div>
                <label class="form-label">Giờ làm thêm tối đa/tháng</label>
                <input v-model="hrSettings.maxOvertimeHours" type="number" class="form-input" />
              </div>
            </div>
            
            <div>
              <label class="form-label">Chính sách tăng lương</label>
              <select v-model="hrSettings.salaryIncreasePolicy" class="form-input">
                <option value="annual">Hàng năm</option>
                <option value="performance">Theo hiệu suất</option>
                <option value="market">Theo thị trường</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Cài đặt chấm công</h3>
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="form-label">Giờ bắt đầu làm việc</label>
                <input v-model="hrSettings.workStartTime" type="time" class="form-input" />
              </div>
              <div>
                <label class="form-label">Giờ kết thúc làm việc</label>
                <input v-model="hrSettings.workEndTime" type="time" class="form-input" />
              </div>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="form-label">Thời gian đi muộn cho phép (phút)</label>
                <input v-model="hrSettings.lateTolerance" type="number" class="form-input" />
              </div>
              <div>
                <label class="form-label">Thời gian về sớm cho phép (phút)</label>
                <input v-model="hrSettings.earlyLeaveTolerance" type="number" class="form-input" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Notification Settings -->
      <div v-if="activeTab === 'notifications'" class="space-y-6">
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Cài đặt thông báo</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-medium text-gray-900">Thông báo email</h4>
                <p class="text-sm text-gray-500">Nhận thông báo qua email</p>
              </div>
              <button
                @click="notificationSettings.email = !notificationSettings.email"
                :class="[
                  notificationSettings.email ? 'bg-primary-600' : 'bg-gray-200',
                  'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
                ]"
              >
                <span
                  :class="[
                    notificationSettings.email ? 'translate-x-5' : 'translate-x-0',
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out'
                  ]"
                />
              </button>
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-medium text-gray-900">Thông báo đơn nghỉ phép</h4>
                <p class="text-sm text-gray-500">Thông báo khi có đơn nghỉ phép mới</p>
              </div>
              <button
                @click="notificationSettings.leaveRequests = !notificationSettings.leaveRequests"
                :class="[
                  notificationSettings.leaveRequests ? 'bg-primary-600' : 'bg-gray-200',
                  'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
                ]"
              >
                <span
                  :class="[
                    notificationSettings.leaveRequests ? 'translate-x-5' : 'translate-x-0',
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out'
                  ]"
                />
              </button>
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-medium text-gray-900">Thông báo chấm công</h4>
                <p class="text-sm text-gray-500">Thông báo về vấn đề chấm công</p>
              </div>
              <button
                @click="notificationSettings.attendance = !notificationSettings.attendance"
                :class="[
                  notificationSettings.attendance ? 'bg-primary-600' : 'bg-gray-200',
                  'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
                ]"
              >
                <span
                  :class="[
                    notificationSettings.attendance ? 'translate-x-5' : 'translate-x-0',
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out'
                  ]"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Security Settings -->
      <div v-if="activeTab === 'security'" class="space-y-6">
        <div class="card">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Cài đặt bảo mật</h3>
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="form-label">Độ dài mật khẩu tối thiểu</label>
                <input v-model="securitySettings.minPasswordLength" type="number" class="form-input" />
              </div>
              <div>
                <label class="form-label">Thời gian hết hạn phiên (phút)</label>
                <input v-model="securitySettings.sessionTimeout" type="number" class="form-input" />
              </div>
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-medium text-gray-900">Yêu cầu xác thực 2 yếu tố</h4>
                <p class="text-sm text-gray-500">Bắt buộc sử dụng 2FA cho tài khoản admin</p>
              </div>
              <button
                @click="securitySettings.require2FA = !securitySettings.require2FA"
                :class="[
                  securitySettings.require2FA ? 'bg-primary-600' : 'bg-gray-200',
                  'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
                ]"
              >
                <span
                  :class="[
                    securitySettings.require2FA ? 'translate-x-5' : 'translate-x-0',
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out'
                  ]"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Save Button -->
      <div class="flex justify-end space-x-3">
        <button @click="resetSettings" class="btn-secondary">
          Khôi phục mặc định
        </button>
        <button @click="saveSettings" class="btn-primary">
          Lưu cài đặt
        </button>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MainLayout from '../layouts/MainLayout.vue'

const tabs = [
  { id: 'general', name: 'Chung' },
  { id: 'hr', name: 'Nhân sự' },
  { id: 'notifications', name: 'Thông báo' },
  { id: 'security', name: 'Bảo mật' }
]

const activeTab = ref('general')

// General settings
const generalSettings = ref({
  companyName: 'Công ty TNHH ABC',
  address: '123 Đường ABC, Quận 1, TP.HCM',
  phone: '028-1234-5678',
  email: 'info@abc.com',
  website: 'https://abc.com',
  language: 'vi',
  timezone: 'Asia/Ho_Chi_Minh'
})

// HR settings
const hrSettings = ref({
  maxAnnualLeave: 12,
  maxSickLeave: 10,
  standardWorkHours: 8,
  maxOvertimeHours: 20,
  salaryIncreasePolicy: 'annual',
  workStartTime: '08:00',
  workEndTime: '17:00',
  lateTolerance: 15,
  earlyLeaveTolerance: 15
})

// Notification settings
const notificationSettings = ref({
  email: true,
  leaveRequests: true,
  attendance: false
})

// Security settings
const securitySettings = ref({
  minPasswordLength: 8,
  sessionTimeout: 30,
  require2FA: false
})

const saveSettings = () => {
  // TODO: Implement save settings
  console.log('Save settings:', {
    general: generalSettings.value,
    hr: hrSettings.value,
    notifications: notificationSettings.value,
    security: securitySettings.value
  })
}

const resetSettings = () => {
  // TODO: Implement reset settings
  console.log('Reset settings')
}
</script> 