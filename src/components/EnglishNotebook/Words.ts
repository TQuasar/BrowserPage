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

/*
interface DictionaryEntry {
    license: License;
    meanings: Meaning[];
    phonetic: string;
    phonetics: Phonetic[];
    sourceUrls: string[];
    word: string;
}

interface License {
    name: string;
    url: string;
}

interface Meaning {
    partOfSpeech: string;
    definitions: Definition[];
    antonyms: string[];
    synonyms: string[];
}

interface Definition {
    antonyms: string[];
    definition: string;
    example: string;
    synonyms: string[];
}

interface Phonetic {
    audio: string;
    license?: License;
    sourceUrl?: string;
    text: string;
}
type DictionaryResponse = DictionaryEntry[];
export default DictionaryResponse;
*/

type xxApi = {
    bookId: string,
    phrases: {
        p_cn: string,
        p_content: string
    }[],
    relWords: {
        Hwds: {
            hwd: string,
            tran: string
        }[],
        Pos: string
    }[],
    sentences: {
        s_cn: string,
        s_content: string
    }[],
    synonyms: {
        Hwds: {
           word: string,
        }[],
        pos: string,
        tran: string
    }[],
    translations: {
        pos: string,
        tran_cn: string
    }[],
    ukphone: string,
    ukspeech: string,
    usphone: string,
    usspeech: string,
    word: string
}

export type {xxApi};