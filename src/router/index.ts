import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { requiresAuth: false }
    },
    {
      path: '/employees',
      name: 'employees',
      component: () => import('../views/EmployeesView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/employees/new',
      name: 'employee-new',
      component: () => import('../views/EmployeeFormView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/employees/:id/edit',
      name: 'employee-edit',
      component: () => import('../views/EmployeeFormView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/departments',
      name: 'departments',
      component: () => import('../views/DepartmentsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/attendance',
      name: 'attendance',
      component: () => import('../views/AttendanceView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/salaries',
      name: 'salaries',
      component: () => import('../views/SalariesView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/reports',
      name: 'reports',
      component: () => import('../views/ReportsView.vue'),
      meta: { requiresAuth: true }
    },
    // Admin routes
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/users',
      name: 'admin-users',
      component: () => import('../views/AdminUsersView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/departments',
      name: 'admin-departments',
      component: () => import('../views/AdminDepartmentsView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/roles',
      name: 'admin-roles',
      component: () => import('../views/AdminRolesView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/organization',
      name: 'admin-organization',
      component: () => import('../views/AdminOrganizationView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/divisions',
      name: 'admin-divisions',
      component: () => import('../views/AdminDivisionsView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    }
  ],
})

// Route guard
router.beforeEach((to, from, next) => {
  const { isAuthenticated, currentUser } = useAuth() // Removed initAuth call here

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    next('/login')
  } else if (to.meta.requiresAdmin && (!isAuthenticated.value || currentUser.value?.role !== 'admin')) {
    // Redirect non-admin users to home page
    next('/')
  } else if (to.path === '/login' && isAuthenticated.value) {
    next('/')
  } else {
    next()
  }
})

export default router
