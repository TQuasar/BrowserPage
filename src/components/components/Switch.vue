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
import {computed, ref} from "vue";

interface Props {
  modelValue: boolean,
  size?: string,

  borderColor?: string,
  buttonColor?: string,
  activeColor?: string,
  inactiveColor?: string

  borderWidth?: string

  during?: number
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  size: '16px',
  borderColor: '#555',
  buttonColor: '#999',
  activeColor: '#08f',
  inactiveColor: '#777',
  borderWidth: '2px',
  during: 0.2,
})

const emit = defineEmits(['update:modelValue']);
let modelValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})
function clickEvent() {
  modelValue.value = !modelValue.value;
}
</script>

<template>
  <div
    class="switch"
    :style="{
      width: `calc(${props.size} * 2)`,
      height: props.size,
      backgroundColor: modelValue ? props.activeColor : props.inactiveColor,
      outline: `${props.borderColor} solid ${props.borderWidth}`,
      transition: `background-color linear ${props.during}s`
    }"
    @click="clickEvent()"
  >
    <div
      class="thumb"
      :style="{
        width: props.size ,
        height: props.size,
        backgroundColor: props.buttonColor,
        transform: `translateX(${modelValue ? '100%' : 0}`,
        outline: `${props.borderColor} solid ${props.borderWidth}`,
        transition: `transform linear ${props.during}s`
      }"
    ></div>
  </div>
</template>

<style scoped>
.switch {
  position: relative;
  display: inline-flex;
  border-radius: 999px;
  user-select: none;
  box-sizing: border-box;
  cursor: pointer;
  margin: 0 15px;
}

.thumb {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  border-radius: 50%;
}
</style>