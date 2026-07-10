<script setup lang="ts">
defineProps<{
  variant?: 'default' | 'primary' | 'outline';
}>();
</script>

<template>
  <span
    :class="[
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors',
      variant === 'primary'
        ? 'bg-primary-100 text-primary-700'
        : variant === 'outline'
          ? 'bg-white text-slate-600 border border-slate-200'
          : 'bg-slate-100 text-slate-700',
    ]"
  >
    <slot />
  </span>
</template>
