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
  direction?: "row" | "column" | "row-reverse" | "column-reverse";
  hoverColor?: string;
  border?: string;
  gap?: string;
}
const props = withDefaults(defineProps<Props>(), {
  direction: "row",
  hoverColor: "rgba(0, 0, 0, 0.05)",
  border: "var(--primaryColor3) solid 2px",
  gap: '0'
});
</script>

<template>
<div id="settingItem">
  <slot></slot>
</div>
</template>

<style scoped>
#settingItem {
  padding: 10px;
  width: 100%;
  min-height: 40px;
  display: flex;
  flex-direction: v-bind(props.direction);
  gap: v-bind(props.gap);
  align-items: center;
  border-radius: 10px;
  border: v-bind(props.border);
  margin-bottom: 10px;
  transition: background-color linear 0.2s;
}
#settingItem:hover {
  background-color: v-bind(props.hoverColor);
}
</style>