<script setup>
import { defineProps } from 'vue'

const props = defineProps(['links'])
</script>


<!-- eslint-disable vue/no-v-html -->
<!-- eslint-disable vue/no-v-text-v-html-on-component -->
<template>
  <template v-if="props.links?.length > 0">
    <VCardText>
      <VItemGroup class="d-flex px-4 pt-2 pb-4 justify-center">
        <VItem
          v-for="(link, index) in props.links"
          :key="index"
        >
          <VBtn
            size="small"
            border
            rounded="xl"
            height="40"
            min-width="40"
            max-width="100"
            class="mx-1 p-4"
            :class="[(!link?.url ? 'bg-secondary' : ''), (link?.active ? 'bg-info' : '')]"
            @click="$emit('paginate', link?.url)"
            v-html="link?.label"
          />
        </VItem>
      </VItemGroup>
    </VCardText>
  </template>
</template>


