import { createRouter, createWebHistory } from '@ionic/vue-router'
import LoginPage from '../views/LoginPage.vue'
import CreatePage from '../views/CreatePostLocal.vue'
import EditPage from '../views/EditPostLocal.vue'
import Tab4Page from '../views/Tab4Page.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: LoginPage
  },
  {
    path: '/tabs/tab4',
    component: Tab4Page
  },
  {
    path: '/create',
    component: CreatePage
  },
  {
    path: '/edit/:id',
    component: EditPage
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
