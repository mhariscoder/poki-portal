<script setup>
import store from '@/store'
import { defineProps } from 'vue'

// Define props using defineProps
const props = defineProps(['title', 'addUrl', 'export'])
const authStore = store.useAuthStore()
</script>

<template>
  <div class="v-card-title d-flex">
    <label>{{ props?.title }}</label>
    <div
      v-if="authStore.user?.user_type === 'admin'"
      class="ml-auto"
    >
      <button
        v-if="props.export"
        class="nav-item text-primary mr-2"
        @click="$emit('exports')"
      >
        <VIcon
          size="30"
          icon="bx-export"
        />
      </button>
      
      <RouterLink
        v-if="props && props?.addUrl"
        :to="props?.addUrl"
        class="nav-item"
      >
        <VIcon
          size="30"
          icon="bx-plus"
        />
      </RouterLink>
    </div>
  </div>
</template>
