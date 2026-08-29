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
import {ref} from "vue";

interface Props {
  name: string,
  fold: boolean
}

const props = defineProps<Props>();
const isFold = ref(props.fold);
</script>

<template>
<div class="settingGroup">
  <div class="title">
    <h1>{{ name }}</h1>
    <div class="folder" @click="isFold = !isFold" :data-fold="!isFold">
      <img width="24" height="24" src="../../assets/images/folderButton.svg" alt="展开">
    </div>
  </div>
  <hr/>
  <div class="content" v-if="!isFold">
    <slot></slot>
  </div>
</div>
</template>

<style scoped>
.settingGroup {
  width: 100%;
  height: 100%;
}

h1 {
  margin-bottom: 0;
  color: var(--textColor7);
  display: inline-block;
  user-select: none;
}

hr {
  width: 95%;
  height: 2px;
  background-color: var(--primaryColor5);
  margin: 5px 0;
  border: none;
}

.folder {
  display: inline-block;
  margin-left: 10px;
  transform: scaleY(-1);
  transition: filter, transform ease 0.2s;
}

.folder:hover {
  filter: brightness(110%);
}

.folder[data-fold=true] {
  transform: scaleY(1);
}

.content {
  display: block;
  width: calc(100% - 30px);
}

.content > * {
  margin-left: 30px;
}
</style>