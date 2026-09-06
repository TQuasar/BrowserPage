/*
 * MIT License
 *
 * Copyright (c) 2026 TQuasar <https://github.com/TQuasar/>
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */

import {Component, Ref} from "vue";

type definition = [partOfSpeech: string, translation: string][];
type relationship = {label: string, word: string;}[];
type glossaryType = { w: string; d: definition; p: string; r: relationship; e: string[]; c: string[]; t: number; l: number; rl: number};
type topicType = { name: string; description: string; words: string[] };
type jsonGlossary = { word: string; definition: definition; pronunciation: string; relationship: relationship; examples: string[]; comment: string[]; type: number; topics?: string[] };
type jsonNotebook = { words: jsonGlossary[]; topics: topicType[] };
type Page = {
    id: number;
    title: string;
    content: string;
};

type PageDef = {
    id: number;
    title: string;
    content: string;
    component: Component;
};

type glossaryTemplate = [string[], unknown[]];

type autocomplete = (word: Ref<string>, pronunciation: Ref<string>, definitions: Ref<definition>, relationships: Ref<relationship>, examples: Ref<string[]>) => void;

export {definition, glossaryType, relationship, topicType, jsonGlossary, jsonNotebook, Page, PageDef, glossaryTemplate, autocomplete};
