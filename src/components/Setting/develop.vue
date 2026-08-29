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
import Group from "@components/components/Group.vue";
import Text from "@components/components/Text.vue";
</script>

<template>
  <Group name="注意事项" :fold="false">
    <Text text="1. 本软件遵循MIT开源协议，具体内容可见源代码的LICENSE文件。" /><br>
    <Text text='2. 本软件按"原样"提供，不作任何保证，作者不对因使用本软件而产生的任何损失承担责任。'/><br>
    <Text text="3. 本软件可能会依赖第三方服务或资源，相关服务受其自身条款约束。"/><br>
    <Text text="4. 本软件是静态网页工具，所有处理均在本地完成，不依赖服务器，也不会将你的信息上传到服务器。"/><br>
    <Text text="5. 本软件由独立开发者维护，无法保证长期可用、持续更新或及时修复所有问题。"/><br>
  </Group>
</template>

<style scoped>
</style>