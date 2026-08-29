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
import Hr from "@components/components/Hr.vue";
import Item from "@components/components/Item.vue";
import Li from "@components/components/Li.vue";
import Text from "@components/components/Text.vue";
import Input from "@components/components/Input.vue";

interface Props {
  title?: string | boolean | undefined,
  order?: "in" | "out" | "no",
  compact?: boolean,
  items: any[]
}
const props = withDefaults(defineProps<Props>(), {
  title: false,
  order: "out",
  compact: false
});
</script>

<template>
  <div class="settingList">
    <div v-if="Boolean(title)">
      <span style="font-weight: bold;font-size: 24px">{{ title }}</span>
      <Hr/>
    </div>
    <Li
        v-for="(item, index) in items"
        :key="index"
        :order="props.order"
        :compact="props.compact"
    ><slot :item="item" :index="index"></slot></Li>
  </div>
</template>

<style scoped>
.settingList {
  display: flex;
  flex-direction: column;
  width: 100%;
  box-sizing: border-box;
  padding: 15px;
}
</style>