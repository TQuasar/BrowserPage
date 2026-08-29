<!--
  - MIT License
  -
  - Copyright (c) 2026 TQuasar <https://github.com/TQuasar/>
  -
  - Permission is hereby granted, free of charge, to any person obtaining a copy
  - of this software and associated documentation files (the "Software"), to deal
  - in the Software without restriction, including without limitation the rights
  - to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  - copies of the Software, and to permit persons to whom the Software is
  - furnished to do so, subject to the following conditions:
  -
  - The above copyright notice and this permission notice shall be included in all
  - copies or substantial portions of the Software.
  -
  - THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  - IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  - FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  - AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  - LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  - OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  - SOFTWARE.
  -
  -->

<script setup lang="ts">
interface Props {
  order: "in" | "out" | "no",
  compact?: boolean,
}
/* TODO:完善in-order模式 */
const props = defineProps<Props>()
</script>

<template>
<span class="settingLi" :class="{ compact: props.compact }">
  <span v-if="props.order !== 'no'">· </span>
  <slot></slot>
</span>
</template>

<style scoped>
.settingLi {
  position: relative;
  display: block;
  padding: 5px;
  border-radius: 5px;
  width: 100%;
  box-sizing: border-box;
  transition: background-color ease 0.2s
}

.settingLi.compact {
  padding: 0;
}

.settingLi:hover {
  background-color: var(--primaryColor2);
}
</style>