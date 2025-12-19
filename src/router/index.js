import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardLayout from '../layouts/DashboardLayout.vue'

// Define your routes
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login' // Redirect root to login
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      // Parent route for the dashboard
      path: '/portfolio',
      component: DashboardLayout,
      meta: { requiresAuth: true }, // Protect this route
      children: [
        {
          path: 'profile',
          name: 'profile',
          component: () => import('../views/ProfileView.vue')
        },
        {
          path: 'showcase',
          name: 'showcase',
          component: () => import('../views/ShowcaseView.vue')
        },
        {
          path: 'contact',
          name: 'contact',
          component: () => import('../views/ContactView.vue')
        },
        {
          path: 'creative',
          name: 'creative',
          component: () => import('../views/CreativeView.vue')
        }
      ]
    }
  ]
})

// Navigation Guard (Simple Auth Check)
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('userAuthenticated')
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router