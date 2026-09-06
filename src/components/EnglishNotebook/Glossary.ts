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

'use strict';
import type {definition, glossaryType, relationship, glossaryTemplate, jsonGlossary, jsonNotebook, topicType} from "./Types";

class Glossary {
    public static readonly baseTime: number = (new Date('2026-06-15T00:00:00')).getTime();
    static readonly DB_NAME = "EnglishNotebookGlossaryDB";
    static readonly STORE_NAME = "glossary";
    static readonly PASSED_NAME = "glossary_passed";
    static readonly DB_VERSION = 6;
    static readonly partOfSpeech = new Set(["n.", "v.", "adj.", "adv.", "pron.", "prep.", "conj.", "interj.", "int.", "art.", "num.", "abbr.", "aux.", "mod.", "vt.", "vi.", "cn.", "un.", "noun", "verb", "adjective", "adverb", "pronoun", "preposition", "conjunction", "interjection", "article", "numeral", "abbreviation", "auxiliary verb", "modal verb", "transitive verb", "intransitive verb", "countable noun", "uncountable noun"]);
    static readonly abbr = {
        "n.": "n.",
        "v.": "v.",
        "adj.": "adj.",
        "adv.": "adv.",
        "pron.": "pron.",
        "prep.": "prep.",
        "conj.": "conj.",
        "interj.": "int.",
        "int.": "int.",
        "art.": "art.",
        "num.": "num.",
        "abbr.": "abbr.",
        "aux.": "aux.",
        "mod.": "mod.",
        "vt.": "vt.",
        "vi.": "vi.",
        "cn.": "cn.",
        "un.": "un.",
        "noun": "n.",
        "verb": "v.",
        "adjective": "adj.",
        "adverb": "adv.",
        "pronoun": "pron.",
        "preposition": "prep.",
        "conjunction": "conj.",
        "interjection": "int.",
        "article": "art.",
        "numeral": "num.",
        "abbreviation": "abbr.",
        "auxiliary verb": "aux.",
        "modal verb": "mod.",
        "transitive verb": "vt.",
        "intransitive verb": "vi.",
        "countable noun": "cn.",
        "uncountable noun": "un."
    } as const;
    static readonly relationship = new Set([...Array.from(Glossary.partOfSpeech), "pl.", "comp.", "sup.", "pt.", "pp.", "v.ing", "syn.", "ant.", "variant", "3s", "full"]);
    static readonly TOPIC_STORE_NAME = "topics";

    static glossary: Map<string, glossaryType> = new Map();
    static topics: Map<string, topicType> = new Map();
    static topicSaveQueue: Promise<void> = Promise.resolve();
    static readonly template: glossaryTemplate = [
        ["w", "d", "p", "r", "e", "c", "t", "l", "rl"],
        ["", [], "", [], [], [], 10, Glossary.baseTime, Glossary.baseTime]
    ];
    static readonly supportsIndexedDB = typeof indexedDB !== "undefined" && indexedDB !== null;
    static dbPromise: Promise<IDBDatabase> | null = Glossary.supportsIndexedDB ? Glossary.openDB() : null;

    static async getDB(): Promise<IDBDatabase> {
        if (!Glossary.supportsIndexedDB || !Glossary.dbPromise) {
            throw new Error("IndexedDB is not available.");
        }
        return Glossary.dbPromise;
    }

    static getAbbr(partOfSpeech: string) {
        if (Glossary.partOfSpeech.has(partOfSpeech)) {
            return Glossary.abbr[partOfSpeech as keyof typeof Glossary.abbr];
        }
        throw new Error(`Invalid part of speech: ${partOfSpeech}`);
    }

    static async openDB(): Promise<IDBDatabase> {
        if (!Glossary.supportsIndexedDB) {
            return Promise.reject(new Error("IndexedDB is not supported in this environment."));
        }

        return new Promise((resolve, reject) => {
            const request = indexedDB.open(Glossary.DB_NAME, Glossary.DB_VERSION);

            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(Glossary.STORE_NAME)) {
                    db.createObjectStore(Glossary.STORE_NAME, { keyPath: "w" });
                }
                if (!db.objectStoreNames.contains(Glossary.PASSED_NAME)) {
                    db.createObjectStore(Glossary.PASSED_NAME, { autoIncrement: true });
                }
                if (!db.objectStoreNames.contains(Glossary.TOPIC_STORE_NAME)) {
                    db.createObjectStore(Glossary.TOPIC_STORE_NAME, { keyPath: "name" });
                }
            };

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
            request.onblocked = () => console.warn("Glossary DB open blocked.");
        });
    }

    static clearLocalStorage() {
        localStorage.removeItem("glossary");
    }

    static async loadAllEntries(db: IDBDatabase): Promise<glossaryType[]> {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(Glossary.STORE_NAME, "readonly");
            const store = transaction.objectStore(Glossary.STORE_NAME);
            const request = store.getAll();

            request.onsuccess = () => {
                resolve(request.result as glossaryType[]);
            };
            request.onerror = () => reject(request.error);
        });
    }

    static async loadAllTopics(db: IDBDatabase): Promise<topicType[]> {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(Glossary.TOPIC_STORE_NAME, "readonly");
            const request = transaction.objectStore(Glossary.TOPIC_STORE_NAME).getAll();
            request.onsuccess = () => resolve(request.result as topicType[]);
            request.onerror = () => reject(request.error);
        });
    }

    static async saveTopic(topic: topicType): Promise<void> {
        const db = await Glossary.getDB();
        const transaction = db.transaction(Glossary.TOPIC_STORE_NAME, "readwrite");
        transaction.objectStore(Glossary.TOPIC_STORE_NAME).put(topic);
        await Glossary.awaitTransaction(transaction);
    }

    static async deleteTopicFromDB(name: string): Promise<void> {
        const db = await Glossary.getDB();
        const transaction = db.transaction(Glossary.TOPIC_STORE_NAME, "readwrite");
        transaction.objectStore(Glossary.TOPIC_STORE_NAME).delete(name);
        await Glossary.awaitTransaction(transaction);
    }

    static async saveEntryToDB(entry: glossaryType): Promise<void> {
        if (!Glossary.supportsIndexedDB) {
            throw new Error("IndexedDB is not available.");
        }

        try {
            const db = await Glossary.getDB();
            const transaction = db.transaction(Glossary.STORE_NAME, "readwrite");
            const store = transaction.objectStore(Glossary.STORE_NAME);
            store.put(entry);
            await Glossary.awaitTransaction(transaction);
        } catch (error) {
            console.error(error);
        }
    }

    static async passedWordToDB(word: string) {
        if (!Glossary.supportsIndexedDB) throw new Error("IndexedDB is not available.");
        if (Glossary.glossary.has(word)) {
            try {
                const db: IDBDatabase = await Glossary.getDB();
                const transaction = db.transaction(Glossary.PASSED_NAME, "readwrite");
                const store = transaction.objectStore(Glossary.PASSED_NAME);
                store.put(word);
                await Glossary.awaitTransaction(transaction);

                this.deleteEntry(word);
            } catch (e) {
                console.error(e);
            }
        }
    }

    static async getPassedWord() {
        if (!Glossary.supportsIndexedDB) {
            throw new Error("IndexedDB is not available.");
        }
        const db = await this.getDB();

        return new Promise((resolve, reject) => {
            const transaction = db.transaction(Glossary.PASSED_NAME, "readonly");
            const store = transaction.objectStore(Glossary.PASSED_NAME);
            const request = store.getAll();

            request.onsuccess = () => {
                resolve(request.result as string[]);
            };
            request.onerror = () => reject(request.error);
        });
    }

    static async deleteEntryFromDB(word: string): Promise<void> {
        if (!Glossary.supportsIndexedDB) {
            throw new Error("IndexedDB is not available.");
        }

        try {
            const db = await Glossary.getDB();
            const transaction = db.transaction(Glossary.STORE_NAME, "readwrite");
            const store = transaction.objectStore(Glossary.STORE_NAME);
            store.delete(word);
            await Glossary.awaitTransaction(transaction);
        } catch (error) {
            console.error(error);
        }
    }

    static async saveAllToDB(): Promise<void> {
        if (!Glossary.supportsIndexedDB) {
            throw new Error("IndexedDB is not available.");
        }

        try {
            const db = await Glossary.getDB();
            const transaction = db.transaction(Glossary.STORE_NAME, "readwrite");
            const store = transaction.objectStore(Glossary.STORE_NAME);
            store.clear();
            for (const entry of this.glossary.values()) {
                store.put(entry);
            }
            await Glossary.awaitTransaction(transaction);
        } catch (error) {
            console.error(error);
        }
    }

    static async awaitTransaction(transaction: IDBTransaction): Promise<void> {
        return new Promise((resolve, reject) => {
            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error);
            transaction.onabort = () => reject(transaction.error);
        });
    }

    static async initialize() {
        if (!Glossary.supportsIndexedDB) {
            throw new Error("IndexedDB is not available.");
        }

        try {
            const db = await Glossary.getDB();
            const storedEntries = await Glossary.loadAllEntries(db);
            const storedTopics = await Glossary.loadAllTopics(db);
            this.topics = new Map(storedTopics.map(topic => [topic.name, {name: topic.name, description: topic.description ?? "", words: [...new Set(topic.words)]}]));
            if (storedEntries.length > 0) {
                this.glossary = new Map(storedEntries.map(entry => [entry.w, entry]));
            } else if (this.glossary.size > 0) {
                await Glossary.saveAllToDB();
                this.clearLocalStorage();
            }
        } catch (error) {
            console.error(error);
        }
    }

    static #checkDefinition(definition: [partOfSpeech: string, translation: string][]) {
        if (!Array.isArray(definition)) {
            throw new Error("Definition must be an array");
        }
        for (const [partOfSpeech, translation] of definition) {
            if (!this.partOfSpeech.has(partOfSpeech)) {
                throw new Error(`Invalid part of speech: ${partOfSpeech}`);
            }
            if (typeof translation !== "string") {
                throw new Error("Translation must be a string");
            }
        }
    }

    static #checkRelationship(relationship: relationship) {
        if (!Array.isArray(relationship)) {
            throw new Error("Definition must be an array");
        }
        for (const relation of relationship) {
            if (!this.relationship.has(relation.label)) {
                throw new Error(`Invalid relationship: ${relationship}`);
            }
        }
    }

    /**
     * @param {string} word - The word to be added to the glossary.
     * @param {definition} definition - The part of speech for the word (e.g., "n.", "v.", "adj.").
     * @param {string} pronunciation - The phonetic symbol of the word (default is an empty string).
     * @param {relationship} relationship - Associate with other vocabulary.
     * @param {string[]} examples - An array of example sentences using the word (default is an empty array).
     * @param {string[]} comment - Comments for the word.
     * @param {number} type - A 1(familiar) ~ 10(unfamiliar) value, it shows that how your familiarity with words.
     * @param {boolean} save save data to db
     */
    static addEntry(word: string, definition: definition = [], pronunciation: string = "", relationship: relationship = [], examples: string[] = [], comment: string[] = [], type: number, save: boolean = true) {
        this.#checkDefinition(definition);
        this.#checkRelationship(relationship);

        definition.forEach(entry => entry[0] = this.getAbbr(entry[0]));
        const entry = {
            "w": word,
            "d": definition,
            "p": pronunciation,
            "r": relationship,
            "e": examples,
            "c": comment,
            "t": Math.max(Math.min(type, 10), 1),
            "l": (new Date()).getTime() - Glossary.baseTime,
            "rl": this.glossary.get(word)?.rl ?? (new Date()).getTime()
        };
        this.glossary.set(word, entry);
        if (save) void Glossary.saveEntryToDB(entry);
    }

    static addEntries(data: jsonGlossary[] | jsonNotebook) {
        const entries = Array.isArray(data) ? data : data.words;
        for (const word of entries) {
            if (Object.hasOwn(word, "word") && Object.hasOwn(word, "definition") && Object.hasOwn(word, "pronunciation") && Object.hasOwn(word, "relationship") && Object.hasOwn(word, "examples") && Object.hasOwn(word, "comment") && Object.hasOwn(word, "type")) Glossary.addEntry(word.word, word.definition, word.pronunciation, word.relationship, word.examples, word.comment, word.type, false);
            else throw new TypeError("Invalid word");
        }
        if (!Array.isArray(data)) {
            for (const topic of data.topics) {
                this.topics.set(topic.name, {name: topic.name, description: topic.description ?? "", words: [...new Set(topic.words)]});
            }
        } else for (const word of entries) {
            for (const topicName of word.topics ?? []) {
                const topic = this.topics.get(topicName) ?? {name: topicName, description: "", words: []};
                this.topics.set(topicName, { ...topic, words: [...new Set([...topic.words, word.word])] });
            }
        }
        void this.saveAllToDB();
        for (const topic of this.topics.values()) void this.saveTopic(topic);
    }

    private static checkProperties(word: object | undefined): glossaryType | undefined {
        if (!word) return word;

        Glossary.template[0].forEach((key, index) => {
            if (!Object.hasOwn(word, key)) {
                word[key] = Glossary.template[1][index];
            }
        });

        this.saveEntryToDB(<glossaryType>word).then();
        return <glossaryType>word;
    }

    static getEntry(word: string) {
        return this.checkProperties(this.glossary.get(word));
        //return this.glossary.get(word);
    }

    static deleteEntry(word: string) {
        this.glossary.delete(word);
        void Glossary.deleteEntryFromDB(word);
    }

    static size() {
        return this.glossary.size;
    }

    static getTopics() {
        return Array.from(this.topics.values()).map(topic => ({name: topic.name, description: topic.description, words: [...topic.words]}));
    }

    static saveTopicWords(name: string, words: string[], description?: string): Promise<void> {
        const cleanName = name.trim();
        if (!cleanName) return Promise.resolve();
        const topic: topicType = {
            name: cleanName,
            description: description ?? this.topics.get(cleanName)?.description ?? "",
            words: [...new Set(words)]
        };
        this.topics.set(cleanName, topic);
        this.topicSaveQueue = this.topicSaveQueue
            .catch(() => undefined)
            .then(() => this.saveTopic({...topic, words: [...topic.words]}));
        return this.topicSaveQueue;
    }

    static deleteTopic(name: string) {
        this.topics.delete(name);
        void this.deleteTopicFromDB(name);
    }

    private static levenshteinDistance(a: string, b: string): number {
        const matrix: number[][] = [];

        // 初始化矩阵
        for (let i = 0; i <= b.length; i++) {
            matrix[i] = [i];
        }
        for (let j = 0; j <= a.length; j++) {
            matrix[0][j] = j;
        }

        // 填充矩阵
        for (let i = 1; i <= b.length; i++) {
            for (let j = 1; j <= a.length; j++) {
                if (b.charAt(i - 1) === a.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1, // 替换
                        matrix[i][j - 1] + 1,     // 插入
                        matrix[i - 1][j] + 1      // 删除
                    );
                }
            }
        }

        return matrix[b.length][a.length];
    }

    private static searchAny(from: string[], query: string, maxSuggestions: number = 10, minSimilarity: number = 0.2): string[] {
        const normalizedQuery = query.trim().toLocaleLowerCase();
        const suggestions: { item: string; similarity: number }[] = [];

        for (const item of from) {
            const normalizedItem = item.toLocaleLowerCase();
            const entry = this.glossary.get(item);
            const searchableText = [normalizedItem, ...(entry?.d ?? []).map(item => item.join(" ").toLocaleLowerCase()), ...(entry?.e ?? []).map(item => item.toLocaleLowerCase())];
            const exact = normalizedItem === normalizedQuery;
            const prefix = normalizedItem.startsWith(normalizedQuery);
            const contains = searchableText.some(text => text.includes(normalizedQuery));
            const distance = Glossary.levenshteinDistance(normalizedQuery, normalizedItem);
            const maxLength = Math.max(normalizedQuery.length, normalizedItem.length, 1);
            const similarity = exact ? 1 : prefix ? 0.95 : contains ? 0.8 : (1 - distance / maxLength) * 0.45;

            if (exact || prefix || contains || (normalizedQuery.length > 1 && similarity >= minSimilarity)) {
                suggestions.push({ item, similarity });
            }
        }

        // 按相似度降序排序
        suggestions.sort((a, b) => b.similarity - a.similarity);

        // 返回最多 maxSuggestions 个建议
        return suggestions.slice(0, maxSuggestions).map(suggestion => suggestion.item);
    }

    static searchWord(query: string, maxSuggestions: number = 10, minSimilarity: number = 0.2): string[] {
        return this.searchAny(this.glossary.keys().toArray(), query, maxSuggestions, minSimilarity);
    }

    static changeTypeLevel(word: string, plus: number) {
        if (!this.glossary.has(word)) return;
        const value = Glossary.getEntry(word)!;
        Glossary.addEntry(value.w, value.d, value.p, value.r, value.e, value.c, Math.max(Math.min(value.t + plus, 10), 1));
    }
}

await Glossary.initialize();
await Glossary.passedWordToDB("upgrade");
console.log(await Glossary.getPassedWord());

export { Glossary };