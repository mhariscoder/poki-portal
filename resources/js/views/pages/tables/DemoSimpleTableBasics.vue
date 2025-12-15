<script setup>
import store from '@/store'
import _ from 'lodash'
import { defineEmits, defineProps } from 'vue'

// Define props using defineProps
const props = defineProps(['t-head', 't-data', 'from', 'actions'])
const emits = defineEmits(['search'])

const route = useRoute()
const authStore = store.useAuthStore()

const search = _.debounce(function (event, context) {
  emits('search', event.target.value)
}, 500)
</script>

<template>
  <VRow class="my-4">
    <VCol
      cols="6"
      offset="0"
      lg="3"
    />
    <VCol
      cols="6"
      offset="0"
      offset-lg="6"
      lg="3"
    >
      <VTextField
        autofocus
        placeholder="SEARCH"
        label="SEARCH"
        type="search"
        class="ml-auto pr-4"
        @input="search"
      />
    </VCol>
  </VRow>
  <VTable>
    <thead>
      <tr>
        <th
          v-for="th in props.tHead"
          :key="th"
        >
          {{ th }}
        </th>  
      </tr>
    </thead>
  
    <tbody v-if="props.tData && props.tData.length > 0">
      <tr
        v-for="(td, index) in props.tData"
        :key="td.id"
      >
        <td>{{ props.from ? (props.from + index) : (index + 1) }}</td>
        <template v-if="Object.keys(td)?.length > 0">
          <template
            v-for="(_td, _index) in td"
            :key="_td"
          >
            <td v-if="_index !== 'id'">
              {{ _td }}
            </td>
          </template>
          
          <td
            v-if="td.hasOwnProperty('id')"
            class="d-flex align-center"
          >
            <RouterLink
              v-if="authStore.user?.user_type === 'admin'"
              :to="route?.name+'/'+td?.id+'/edit'"
              class="text-info"
            >
              <VIcon
                size="30"
                icon="bx-edit"
              />
            </RouterLink>
            
            <button
              v-if="authStore.user?.user_type === 'admin'"
              class="text-error"
              size="30"
              @click="$emit('remove', td?.id)"
            >
              <VIcon
                size="30"
                icon="bx-x"
              />
            </button>

            <template v-if="props.actions?.length > 0">
              <VMenu>
                <template #activator="{ props }">
                  <button
                    icon
                    size="30"
                    class="text-primary"
                    v-bind="props"
                  >
                    <VIcon icon="bx-dots-vertical" />
                  </button>
                </template>
                <VList class="border">
                  <VListItem
                    v-for="(action, key) in props.actions"
                    :key="key"
                    :value="key"
                    min-height="auto"
                    class="px-0"
                  >
                    <template v-if="action?.can">
                      <template v-if="action?.type === 'link'">
                        <RouterLink
                          :to="action?.action(td?.id)"
                          class="text-primary px-4 d-block w-100 text-left"
                        >
                          <VIcon
                            v-if="action?.icon"
                            size="30"
                            :icon="action?.icon"
                          />
                          {{ action?.title }}
                        </RouterLink>
                      </template>
                      <template v-if="action?.type === 'button'">
                        <button
                          icon
                          size="30"
                          class="text-primary px-4 d-block w-100 text-left"
                          @click="action?.action(td?.id, td)"
                        >
                          <VIcon
                            v-if="action?.icon"
                            size="30"
                            :icon="action?.icon"
                          />
                          {{ action?.title }}
                        </button>
                      </template>
                    </template>
                  </VListItem>
                </VList>
              </VMenu>
    
              <!--
                <template
                v-for="(action, key) in props.actions"
                :key="key"
                >
                <template v-if="action?.can">
                <template v-if="action?.type === 'link'">
                <RouterLink
                :to="action?.action(td?.id)"
                class="text-primary"
                >
                <VIcon
                size="30"
                :icon="action?.icon"
                />
                </RouterLink>
                </template>
                <template v-if="action?.type === 'button'">
                <button
                icon
                size="30"
                class="text-primary"
                @click="action?.action(td?.id)"
                >
                <VIcon
                size="30"
                :icon="action?.icon"
                />
                </button>
                </template>
                </template>
                </template> 
              -->
            </template>
          </td>
        </template>
      </tr>
    </tbody>

    <tbody v-else>
      <tr><td>No record found!</td></tr>
    </tbody>
  </VTable>
</template>
