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
import {provide, ref, Ref} from "vue";
import PageBox from "@components/Page/PageBox.vue";
import Setting from "@components/Setting/Setting.vue";
import Tips from "@components/Tips/Tips.vue";
import manageTips from "@components/Tips/Tips";

const openSetting: Ref<boolean> = ref(false);

document.addEventListener('mousedown', (e) => {
  if (e.button !== 0) {
    e.preventDefault();
  }
})
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
})
/* 修改开启设置的状态 */
provide("changeSetting", () => {
  openSetting.value = !openSetting.value;
  if (!openSetting.value) manageTips.addTip({type: "info", text: "别忘了保存设置~", time: 1500})
});

</script>

<template>
  <div class="app">
    <Tips/>
    <Setting :open-setting="openSetting"/>
    <PageBox/>
  </div>
</template>

<style>
:root {
  --primaryColor1: #F1F8E9;
  --primaryColor2: #E8F5E9;
  --primaryColor3: #b6d5b8;
  --primaryColor4: #A5D6A7;
  --primaryColor5: #81C784;

  --settingColor1: rgb(223 236 223 / 0.8);

  --textColor1: #212121;
  --textColor2: #424242;
  --textColor3: #616161;
  --textColor4: #757575;
  --textColor5: #9E9E9E;
  --textColor6: #BDBDBD;
  --textColor7: #4CAF50;

  --buttonColor1: #A5D6A7;
  --buttonColor2: #81C784;
  --buttonColor3: #66BB6A;
  --buttonColor4: #E8F5E9;

  --functionColor1: #66BB6A;
  --functionColor2: #FFB74D;
  --functionColor3: #EF5350;
  --functionColor4: #42A5F5;
  --functionColor5: #0288D1;
  --functionColor6: #BA68C8;
  --functionColor7: #FFF176;
  --functionColor8: #BDBDBD;

  --linkColor: #4007a2;
  --linkColorHover: #6618e8;
  --linkColorFocus: #3e0a93;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
  background-color: var(--primaryColor1);
}

.app {
  display: flex;
  flex-direction: row;
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

img {
  user-select: none;
}
</style>
<style>
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}

::-webkit-scrollbar-track {
  display: none;
}

::-webkit-scrollbar-thumb {
  display: none;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

</style>