<script setup lang="ts">
import { Avatar } from 'antdv-next';
import type { AvatarSlots } from 'antdv-next';

defineSlots<AvatarSlots>();
</script>

<template>
  <Avatar>
    <template
      v-for="(_, name) in $slots"
      :key="name"
      #[name]="slotProps"
    >
      <slot
        :name="name as keyof AvatarSlots"
        v-bind="slotProps ?? {}"
      />
    </template>
  </Avatar>
</template>
