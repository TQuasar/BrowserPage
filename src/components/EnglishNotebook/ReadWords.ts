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

import Tips from "@components/Tips/Tips";

class ReadWords {
    static div = document.createElement('div');
    static mapping: Map<string, HTMLAudioElement> = new Map();
    static speeches: Map<string, SpeechSynthesisUtterance> = new Map();
    static {
        document.body.append(ReadWords.div);
    }
    static support: boolean = 'speechSynthesis' in window;

    static read(word: string) {
        try {
            /* 加载缓存在DOM的audio */
            const audio: HTMLAudioElement = ReadWords.mapping.get(word)!;
            audio.play().catch(e => {
                throw e;
            });
        } catch (e) {
            try {
                /* 无缓存尝试获取 */
                const audio = document.createElement('audio');
                audio.src = `https://dict.youdao.com/dictvoice?audio=${word}&type=2`;
                ReadWords.mapping.set(word, audio);
                ReadWords.div.appendChild(audio);
                audio.play().catch(e => {
                    throw e;
                })
            } catch (e) {
                /* 不在词库中的单词 */
                if (ReadWords.support) {
                    /* 支持朗读 */
                    let speech;
                    if (ReadWords.speeches.has(word)) {
                        speech = ReadWords.speeches.get(word)!;
                    } else {
                        speech = new SpeechSynthesisUtterance(word);
                        speech.lang = "en-US";
                        ReadWords.speeches.set(word, speech);
                    }
                    window.speechSynthesis.speak(speech);
                } else {
                    Tips.addTip({type: "warn", text: "Playback failed", time: 1500});
                }
            }
        }
    }
}

export default ReadWords;