# autoSize

## Description (en-US)

Even with `:rows="1"`, you can enter multiple lines of text. Use `autoSize` to let the input grow with its content. Try entering five lines in this example. The input grows to four rows, then scrolls.

## Source

```vue
<script setup lang="ts">
import type { MentionsProps } from 'antdv-next'

const options: MentionsProps['options'] = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]
</script>

<template>
  <a-mentions :auto-size="{ minRows: 1, maxRows: 4 }" style="width: 100%" :options="options" />
</template>
```
