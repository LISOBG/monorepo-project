<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { UserDto } from '@my/shared-types'

const user = ref<UserDto | null>(null)

onMounted(async () => {
  const res = await fetch('/api/user')
  user.value = await res.json()
})
</script>

<template>
  <div>
    <h1>Monorepo 测试1</h1>
    <pre>{{ user }}</pre>
  </div>
</template>