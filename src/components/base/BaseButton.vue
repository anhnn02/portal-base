<script setup lang="ts">
import { Button, Tooltip } from 'antdv-next';
import { computed, useSlots } from 'vue';
import type { AppIcon } from '@/assets/icons';
import BaseIcon from '@/components/base/BaseIcon.vue';
import { usePermission } from '@/composables/usePermission';
import type { Permission } from '@/constants/permission';

defineOptions({ inheritAttrs: false });

interface Props {
  label?: string;
  variant?: 'primary' | 'secondary';
  icon?: AppIcon;
  iconOnly?: boolean;
  type?: 'button' | 'submit' | 'reset';
  permission?: Permission | Permission[];
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  variant: 'primary',
  icon: undefined,
  type: 'button',
  permission: undefined,
});
const emit = defineEmits<{ click: [event: MouseEvent] }>();
const slots = useSlots();

const { hasPermission } = usePermission();

const isVisible = computed(() => !props.permission || hasPermission(props.permission));
const antdType = computed(() => (props.variant === 'primary' ? 'primary' : 'default'));
const hasText = computed(() => !props.iconOnly && Boolean(props.label || slots.default));
</script>

<template>
  <Tooltip
    v-if="isVisible"
    :title="iconOnly ? label : undefined"
  >
    <Button
      v-bind="$attrs"
      :type="antdType"
      :html-type="type"
      :aria-label="iconOnly ? label : undefined"
      @click="emit('click', $event)"
    >
      <template
        v-if="icon"
        #icon
      >
        <BaseIcon :name="icon" />
      </template>
      <slot v-if="hasText">{{ label }}</slot>
    </Button>
  </Tooltip>
</template>
