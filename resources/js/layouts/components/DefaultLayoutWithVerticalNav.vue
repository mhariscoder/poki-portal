<script setup>
import upgradeBannerDark from '@images/pro/upgrade-banner-dark.png'
import upgradeBannerLight from '@images/pro/upgrade-banner-light.png'
import VerticalNavLayout from '@layouts/components/VerticalNavLayout.vue'
import VerticalNavLink from '@layouts/components/VerticalNavLink.vue'
import { useTheme } from 'vuetify'

// Components
// import Footer from '@/layouts/components/Footer.vue'
import NavbarThemeSwitcher from '@/layouts/components/NavbarThemeSwitcher.vue'
import UserProfile from '@/layouts/components/UserProfile.vue'
import store from '@/store'
import { useRouter } from 'vue-router'

const vuetifyTheme = useTheme()
const authStore = store.useAuthStore()
const companyStore = store.useCompanyStore()
const vendorStore = store.useVendorStore()
const router = useRouter()

const upgradeBanner = computed(() => {
  return vuetifyTheme.global.name.value === 'light' ? upgradeBannerLight : upgradeBannerDark
})

const companyLogout = async () => {
  await companyStore.logout()
  window.location.reload()
}

const vendorLogout = async () => {
  await vendorStore.logout()
  window.location.reload()
}

console.log('authStore.admintoken', authStore.admintoken)
</script>

<template>
  <VerticalNavLayout>
    <!-- 👉 navbar -->
    <template #navbar="{ toggleVerticalOverlayNavActive }">
      <div class="d-flex h-100 align-center">
        <!-- 👉 Vertical nav toggle in overlay mode -->
        <IconBtn
          class="ms-n3 d-lg-none"
          @click="toggleVerticalOverlayNavActive(true)"
        >
          <VIcon icon="bx-menu" />
        </IconBtn>

        <!-- 👉 Search -->
        <div
          class="d-flex align-center cursor-pointer"
          style="user-select: none;"
        >
          <!-- 👉 Search Trigger button -->
          <IconBtn>
            <VIcon icon="bx-search" />
          </IconBtn>

          <span class="d-none d-md-flex align-center text-disabled">
            <span class="me-3">Search</span>
            <span class="meta-key">&#8984;K</span>
          </span>
        </div>

        <VSpacer />

        <IconBtn
          class="me-2"
          href="https://github.com/themeselection/sneat-vuetify-vuejs-laravel-admin-template-free"
          target="_blank"
          rel="noopener noreferrer"
        >
          <VIcon icon="bxl-github" />
        </IconBtn>

        <IconBtn class="me-2">
          <VIcon icon="bx-bell" />
        </IconBtn>

        <NavbarThemeSwitcher class="me-2" />

        <UserProfile />
      </div>
    </template>

    <template #vertical-nav-content>
      <VerticalNavLink
        :item="{
          title: 'Dashboard',
          icon: 'bx-home',
          to: '/dashboard',
        }"
      />

      <VerticalNavLink
        v-if="authStore.user?.is_super_admin"
        :item="{
          title: 'Vendor',
          icon: 'bx:bxs-buildings',
          to: '/vendor',
        }"
      />
      <template v-else-if="authStore.admintoken">
        <VerticalNavLink
          :item="{
            title: 'Vendor Logout',
            icon: 'bx:log-out',
          }" 
          @click="vendorLogout"
        >
          Vendor Logout
        </VerticalNavLink>
      </template>

      <!--
      <VerticalNavLink
        v-if="authStore.user?.is_super_admin"
        :item="{
          title: 'Company',
          icon: 'bx:bxs-buildings',
          to: '/company',
        }"
      />
      <template v-else-if="authStore.admintoken">
        <VerticalNavLink
          :item="{
            title: 'Company Logout',
            icon: 'bx:log-out',
          }" 
          @click="companyLogout"
        >
          Company Logout
        </VerticalNavLink>
      </template>
      <VerticalNavLink
        v-if="authStore.user?.user_type === 'admin' || authStore.user?.user_type === 'guard'"
        :item="{
          title: 'Apartment',
          icon: 'bx:building',
          to: '/apartment',
        }"
      />
      -->
      <VerticalNavLink
        v-if="authStore.user?.user_type === 'admin'"
        :item="{
          title: 'User',
          icon: 'bx:bxs-group',
          to: '/user',
        }"
      />
      <!--
      <VerticalNavLink
        v-if="authStore.user?.user_type === 'admin'"
        :item="{
          title: 'Bill',
          icon: 'bx:copy-alt',
          to: '/bill/create-all',
        }"
      />
      <VerticalNavLink
        v-if="authStore.user?.is_super_admin"
        :item="{
          title: 'Module',
          icon: 'bx:box',
          to: '/module',
        }"
      />
      -->
      <!--
        <VerticalNavLink
        :item="{
        title: 'Account Settings',
        icon: 'mdi-account-cog-outline',
        to: '/account-settings',
        }"
        />
      -->
      <!-- 👉 Pages -->
      <!--
        <VerticalNavSectionTitle
        :item="{
        heading: 'Pages',
        }"
        />
        <VerticalNavLink
        :item="{
        title: 'Login',
        icon: 'bx-log-in',
        to: '/login',
        }"
        />
        <VerticalNavLink
        :item="{
        title: 'Register',
        icon: 'bx-user-plus',
        to: '/register',
        }"
        />
        <VerticalNavLink
        :item="{
        title: 'Error',
        icon: 'bx-info-circle',
        to: '/no-existence',
        }"
        />
      -->
      <!-- 👉 User Interface -->
      <!-- 
        <VerticalNavSectionTitle
        :item="{
        heading: 'User Interface',
        }"
        />
        <VerticalNavLink
        :item="{
        title: 'Typography',
        icon: 'mdi-alpha-t-box-outline',
        to: '/typography',
        }"
        />
        <VerticalNavLink
        :item="{
        title: 'Icons',
        icon: 'bx-show',
        to: '/icons',
        }"
        />
        <VerticalNavLink
        :item="{
        title: 'Cards',
        icon: 'bx-credit-card',
        to: '/cards',
        }"
        />
        <VerticalNavLink
        :item="{
        title: 'Tables',
        icon: 'bx-table',
        to: '/tables',
        }"
        />
        <VerticalNavLink
        :item="{
        title: 'Form Layouts',
        icon: 'mdi-form-select',
        to: '/form-layouts',
        }"
        />
      -->
    </template>

    <!--
      <template #after-vertical-nav-items>
      <a
      href="https://themeselection.com/item/sneat-vuetify-vuejs-laravel-admin-template"
      target="_blank"
      rel="noopener noreferrer"
      style="margin-left: 7px;"
      >
      <img
      :src="upgradeBanner"
      alt="upgrade-banner"
      transition="scale-transition"
      class="upgrade-banner mx-auto"
      style="max-width: 230px;"
      >
      </a>
      </template> 
    -->

    <!-- 👉 Pages -->
    <slot />

    <!-- 👉 Footer -->
    <template #footer>
      <!-- <Footer /> -->
    </template>
  </VerticalNavLayout>
</template>

<style lang="scss" scoped>
.meta-key {
  border: thin solid rgba(var(--v-border-color), var(--v-border-opacity));
  border-radius: 6px;
  block-size: 1.5625rem;
  line-height: 1.3125rem;
  padding-block: 0.125rem;
  padding-inline: 0.25rem;
}
</style>
