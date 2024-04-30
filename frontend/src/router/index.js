import { createRouter, createWebHistory } from 'vue-router'
import AuthView from '../views/AuthView.vue'

const routes = [
  {
    path: '/',
    name: 'Auth',
    component: AuthView
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/HomeView.jsx')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
