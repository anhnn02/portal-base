<script setup lang="ts">
import BaseSkeleton from '@/components/base/BaseSkeleton.vue';

defineProps<{ rows: number; columns: number }>();
</script>

<template>
  <tr
    v-for="row in rows"
    :key="row"
  >
    <td
      v-for="column in columns"
      :key="column"
      class="ant-table-cell"
    >
      <BaseSkeleton variant="line" />
    </td>
  </tr>
</template>
