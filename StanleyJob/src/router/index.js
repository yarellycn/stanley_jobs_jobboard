import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import SignUp from '@/views/SignUp.vue'
import TestView from '@/views/TestView.vue'
import MyAccount from '@/views/MyAccount.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignUp,
    },
    {
      path: '/test',
      name: 'test',
      component: TestView,
      path: '/myaccount',
      name: 'myaccount',
      component: MyAccount,
    }
  ],
})

export default router