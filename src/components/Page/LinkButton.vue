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

<script lang="ts" setup>
interface Props {
  imgIco: string;
  targetName: string;
  targetUrl: string;
}

const props = defineProps<Props>();
const openWindow = (url: string) => {
  window.open(url);
};
</script>

<template>
  <div class="linkBox">
    <img class="linkIco" alt="图像" :src="imgIco" width="16" height="16"/>
    <span class="linkText" @click="openWindow(targetUrl)">{{ targetName }}</span>
  </div>
</template>

<style scoped>
  .linkBox {
    display: flex;
    flex-direction: row;
    align-items: center;
    transition: background-color ease 0.2s;
    border-radius: 3px;
    padding: 3px;
    cursor: pointer;
  }

  .linkBox:hover {
    background-color: var(--buttonColor4);
  }

  .linkIco {
    margin-right: 2px;
    pointer-events: none;
  }

  .linkText {
    width: 75px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--textColor1);
    text-decoration: none;
    font-size: 12px;
  }

  .linkText:hover {
    color: var(--textColor2);
  }

  .linkText:focus {
    color: var(--textColor3);
  }
</style>