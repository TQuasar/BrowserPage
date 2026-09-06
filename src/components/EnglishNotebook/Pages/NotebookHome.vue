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
import { Glossary } from "@components/EnglishNotebook/Glossary";
import { ref, inject, computed } from "vue";
import Input from "@components/components/Input.vue";
import Button from "@components/components/Button.vue";
import List from "@components/components/List.vue";
import Checkbox from "@components/components/Checkbox.vue";
import { useGlossaryForm } from "@components/EnglishNotebook/useGlossaryForm";
import type { autocomplete } from "@components/EnglishNotebook/Types";
import manageUserConfig from "@utils/manageUserConfig";

const searchValue = ref("");
const searchResult = ref<string[]>([]);
const {
    word,
    pronunciation,
    definitions,
    relationships,
    examples,
    comments,
    normalizedDefinitions,
    normalizedRelationships,
    normalizedExamples,
    normalizedComments,
    typeLevel,
    addDefinition,
    removeDefinition,
    addRelationship,
    removeRelationship,
    addExample,
    removeExample,
    addComment,
    removeComment,
    resetForm,
    changeLevelType
} = useGlossaryForm();

const defaultWords = () => {
  searchResult.value = [] /*Array.from(Glossary.glossary.keys())*/;
};

const searchInput: string = "";
const selectedTopics = ref<string[]>([]);
const topics = computed(() => Glossary.getTopics());
const searchWords = (value: string) => {
  searchValue.value = String(value);
  if (!searchValue.value.trim()) {
    defaultWords();
    return;
  }
  searchResult.value = Glossary.searchWord(searchValue.value.trim());
};

const addWord = () => {
  const trimmedWord = word.value.trim();
  if (!trimmedWord) {
    return;
  }
  Glossary.addEntry(
    trimmedWord,
    normalizedDefinitions.value,
    pronunciation.value.trim(),
    normalizedRelationships.value,
    normalizedExamples.value,
    normalizedComments.value,
      10
  );

  for (const topic of topics.value) {
    if (selectedTopics.value.includes(topic.name)) {
      Glossary.saveTopicWords(topic.name, [...topic.words, trimmedWord]);
    }
  }

  resetForm();
  selectedTopics.value = [];
  defaultWords();
};
const openPrint = <()=>void>inject("print");
const autocomplete = (<autocomplete>inject("autocompleteWords")).bind(null, word, pronunciation, definitions, relationships, examples);

defaultWords();

const openWordPage = <(word: string)=>void>inject("openWordPage");
const openGlossary = <()=>void>inject("openGlossary");
const openPractise = <()=>void>inject("openPractise");
const openTopics = <()=>void>inject("openTopics");
const loadWords = <()=>Promise<void>>inject("loadWords");
const moodsIcon = <string[]>inject("moodsIcon");
</script>

<template>
  <div class="notebook-home">
    <h1>Welcome to {{ manageUserConfig.getConfig("userName") }}'s English notebook!</h1>
    <p>You can record the words you don't know and the sentences you like.</p>
    <hr/>

    <section class="word-summary">
      <h2>Words</h2>
      <p>You recorded a total of {{ Glossary.size() }} word(s)!</p>
      <Button type="primary" @click="openPrint()">Print Words</Button>
      <Button type="primary" style="margin-left: 15px;" @click="openGlossary()">Glossary</Button>
      <Button type="primary" style="margin-left: 15px;" @click="openPractise()">Practise</Button>
      <Button type="primary" style="margin-left: 15px;" @click="openTopics()">Topics</Button>
      <Button type="primary" style="margin-left: 15px;" @click="loadWords()">Load</Button>
    </section>

    <section class="word-form">
      <h3>Add a new word</h3>
      <div class="form-row">
        <Input v-model="word" placeholder="Word" width="20%" />
        <Input v-model="pronunciation" placeholder="Pronunciation" width="20%" />
      </div>
      <div v-if="topics.length" class="topic-selection">
        <span class="topic-selection-title">Add to topics</span>
        <label v-for="topic in topics" :key="topic.name" class="topic-option">
          <Checkbox
            :model-value="selectedTopics.includes(topic.name)"
            @update:model-value="checked => selectedTopics = checked ? [...selectedTopics, topic.name] : selectedTopics.filter(item => item !== topic.name)"
          />
          <span>{{ topic.name }}</span>
        </label>
      </div>
      <!-- Definition -->
      <div class="nested-group">
        <div class="group-header">
          <span>Definitions</span>
          <Button type="success" size="small" @click="addDefinition">+ Add definition</Button>
        </div>
        <div v-for="(definition, index) in definitions" :key="index" class="form-row">
          <Input v-model="definition[0]" placeholder="Part of speech (e.g. n.)" width="20%" />
          <Input v-model="definition[1]" placeholder="Translation" width="50%" />
          <Button type="danger" size="small" plain @click="() => removeDefinition(index)">Remove</Button>
        </div>
      </div>
      <!-- Relationship -->
      <div class="nested-group">
        <div class="group-header">
          <span>Relationship</span>
          <Button type="success" size="small" @click="addRelationship">+ Add relation</Button>
        </div>
        <div v-for="(relationship, index) in relationships" :key="index" class="form-row">
          <Input v-model="relationship.label" placeholder="Relation type" width="20%" />
          <Input v-model="relationship.word" placeholder="Relation word" width="50%" />
          <Button type="danger" size="small" plain @click="() => removeRelationship(index)">Remove</Button>
        </div>
      </div>
      <!-- Examples -->
      <div class="nested-group">
        <div class="group-header">
          <span>Examples</span>
          <Button type="success" size="small" @click="addExample">+ Add example</Button>
        </div>
        <div v-for="(example, index) in examples" :key="index" class="form-row">
          <Input v-model="examples[index]" placeholder="Example sentence" width="80%" />
          <Button type="danger" size="small" plain @click="() => removeExample(index)">Remove</Button>
        </div>
      </div>
      <!-- Comments -->
      <div class="nested-group">
        <div class="group-header">
          <span>Comment</span>
          <Button type="success" size="small" @click="addComment">+ Add comment</Button>
        </div>
        <div v-for="(comment, index) in comments" :key="index" class="form-row">
          <Input v-model="comments[index]" placeholder="Introduction to this word" width="80%" />
          <Button type="danger" size="small" plain @click="() => removeComment(index)">Remove</Button>
        </div>
      </div>
      <!-- Save word -->
      <div class="actions">
        <Button type="primary" @click="addWord">Save Word</Button>
        <Button type="primary" @click="autocomplete">Autocomplete</Button>
      </div>
    </section>

    <section class="search-section">
      <h3>Search Words</h3>
      <Input
        :model-value="searchValue"
        @input="e => {searchInput = String(e);searchWords(searchInput);}"
        placeholder="Search word..."
        width="90%"
      />
      <List v-if="searchResult.length" :items="searchResult" order="no" v-slot="{ item }" id="searchWordsList">
        <div class="search-item">
          <img style="pointer-events: none;" :src="moodsIcon[(Glossary.getEntry(item)!.t-1)!]" alt="图片" width="16" height="16" >
          <span @click="() => openWordPage(item)" class="word-link">
            <span class="word-partOfSpeech">{{ Glossary.getEntry(item)?.d.map(d => d[0]).join('/ ') }}</span>
            <span class="word-spell">{{ item }}</span>
            <span class="word-pronunciation">{{ Glossary.getEntry(item)?.p }}</span>
            <span class="word-translate">{{ Glossary.getEntry(item)?.d.map(d => d[1]).join(';') }}</span>
          </span>
          <Button type="danger" size="smaller" plain @click="Glossary.deleteEntry(item);searchWords(searchInput);">Delete</Button>
        </div>
      </List>
      <div v-else style="color: #3b3a34;">No search results available at the moment.</div>
    </section>
  </div>
</template>

<style scoped>
.notebook-home {
  padding: 16px;
}
.word-summary {
  margin-bottom: 24px;
}
.word-form,
.search-section {
  text-align: center;
  margin-bottom: 24px;
  padding: 16px;
  border: 1px solid #e2e2e2;
  border-radius: 8px;
  background: #fffefa;
}
.form-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 12px;
}
.nested-group {
  margin-top: 16px;
}
.topic-selection {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
  padding: 8px 0;
}
.topic-selection-title {
  color: #3b3a34;
  font-weight: 600;
}
.topic-option {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.group-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.topic-option {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0 12px 8px 0;
}
.actions {
  margin-top: 16px;
  display: flex;
  gap: 15px;
}
.search-item {
  padding: 10px 0;
  display: inline-block;
}
#searchWordsList {
  text-align: left;
  width: 90%;
  box-sizing: content-box;
}
.word-link {
  flex-grow: 1;
}
.search-item {
  height: 10px;
  display: flex;
  align-items: center;
}
.word-partOfSpeech {
  font-size: 12px;
  color: #3b3a34;
}
.word-spell {
  font-size: 14px;
}
.word-pronunciation {
  font-size: 10px;
  color: #9E9E9E;
}
.word-translate {
  font-size: 12px;
  color: #454545;
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
