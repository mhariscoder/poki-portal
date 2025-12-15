import authGuard from '@/guards/authGuard'
import guestGuard from '@/guards/guestGuard'
import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/dashboard' },
    {
      path: '/',
      component: () => import('../layouts/default.vue'),
      children: [
        {
          path: 'dashboard',
          component: () => import('../pages/dashboard.vue'),
          beforeEnter: [authGuard],
        },
        // {
        //   name: 'company',
        //   path: 'company',
        //   component: () => import('../pages/company/index.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'companyCreate',
        //   path: 'company/create',
        //   component: () => import('../pages/company/create-or-edit.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'companyEdit',
        //   path: 'company/:id/edit',
        //   component: () => import('../pages/company/create-or-edit.vue'),
        //   beforeEnter: [authGuard],
        // },
       
        {
          name: 'vendor',
          path: 'vendor',
          component: () => import('../pages/vendor/index.vue'),
          beforeEnter: [authGuard],
        },
        {
          name: 'vendorCreate',
          path: 'vendor/create',
          component: () => import('../pages/vendor/create-or-edit.vue'),
          beforeEnter: [authGuard],
        },
        {
          name: 'vendorEdit',
          path: 'vendor/:id/edit',
          component: () => import('../pages/vendor/create-or-edit.vue'),
          beforeEnter: [authGuard],
        },
        {
          name: 'user',
          path: 'user',
          component: () => import('../pages/user/index.vue'),
          beforeEnter: [authGuard],
        },
        {
          name: 'userCreate',
          path: 'user/create',
          component: () => import('../pages/user/create-or-edit.vue'),
          beforeEnter: [authGuard],
        },
        {
          name: 'userEdit',
          path: 'user/:id/edit',
          component: () => import('../pages/user/create-or-edit.vue'),
          beforeEnter: [authGuard],
        },
         // {
        //   name: 'paymentCreate',
        //   path: 'payment/:party_id/create',
        //   component: () => import('../pages/payment/create-or-edit.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'apartment',
        //   path: 'apartment',
        //   component: () => import('../pages/apartment/index.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'apartmentCreate',
        //   path: 'apartment/create',
        //   component: () => import('../pages/apartment/create-or-edit.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'apartmentEdit',
        //   path: 'apartment/:id/edit',
        //   component: () => import('../pages/apartment/create-or-edit.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'billCreateAll',
        //   path: 'bill/create-all',
        //   component: () => import('../pages/bill/create-all.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'billCreate',
        //   path: 'bill/:id/create',
        //   component: () => import('../pages/bill/create.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'module',
        //   path: 'module',
        //   component: () => import('../pages/module/index.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'moduleCreate',
        //   path: 'module/create',
        //   component: () => import('../pages/module/create-or-edit.vue'),
        //   beforeEnter: [authGuard],
        // },
        // {
        //   name: 'moduleEdit',
        //   path: 'module/:id/edit',
        //   component: () => import('../pages/module/create-or-edit.vue'),
        //   beforeEnter: [authGuard],
        // },
        {
          path: 'account-settings',
          component: () => import('../pages/account-settings.vue'),
          beforeEnter: [authGuard],
        },
        {
          path: 'reset-password/:token',
          component: () => import('../pages/reset-password.vue'),
          beforeEnter: [authGuard],
        },
        {
          path: 'typography',
          component: () => import('../pages/typography.vue'),
          beforeEnter: [authGuard],
        },
        {
          path: 'icons',
          component: () => import('../pages/icons.vue'),
          beforeEnter: [authGuard],
        },
        {
          path: 'cards',
          component: () => import('../pages/cards.vue'),
          beforeEnter: [authGuard],
        },
        {
          path: 'tables',
          component: () => import('../pages/tables.vue'),
          beforeEnter: [authGuard],
        },
        {
          path: 'form-layouts',
          component: () => import('../pages/form-layouts.vue'),
          beforeEnter: [authGuard],
        },
      ],
    },
    {
      path: '/',
      component: () => import('../layouts/blank.vue'),
      beforeEnter: [guestGuard],
      children: [
        {
          path: 'login',
          component: () => import('../pages/login.vue'),
        },
        {
          path: 'register',
          component: () => import('../pages/register.vue'),
        },
        {
          path: '/:pathMatch(.*)*',
          component: () => import('../pages/[...all].vue'),
        },
      ],
    },
  ],
})

// router.beforeEach((to, from, next) => {
   
  

  
  
// })

export default router
