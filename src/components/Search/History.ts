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

import {Ref} from "vue";
import settingConfig from "@components/Search/manageSettingConfig";
import Tips from "@components/Tips/Tips";

class History {
    public static searchHistories: Ref<string[][]> = settingConfig.getConfig("history");
    public static maxHistory: Ref<number> = settingConfig.getConfig("maxHistory");
    public static showHistory: Ref<number> = settingConfig.getConfig("showHistory");
    public static incognitoMode: Ref<boolean> = settingConfig.getConfig("incognitoMode");
    public static openMethod: Ref<string> = settingConfig.getConfig("openMethod");

    public static tools = [
        {"name": "清空历史记录", "click": History.clearItems}
    ];

    private static writeHistory(): void {
        settingConfig.setConfig(History.searchHistories.value, "history");
        settingConfig.writeConfig();
    }

    public static addItem(query: string, url: string): void {
        if (History.incognitoMode.value) return;  /* 无痕模式下不记录 */
        History.searchHistories.value.unshift([query, url]);
        if (History.searchHistories.value.length >= History.maxHistory.value) {
            History.searchHistories.value = History.searchHistories.value.slice(0, History.maxHistory.value);
        }
        History.writeHistory();
    }

    public static deleteItem(index: number, tip: boolean = true): void {
        History.searchHistories.value.splice(index, 1);
        History.writeHistory();

        if (tip) Tips.addTip({type: 'succeed', text: '删除成功', time: 1000})
    }

    public static clearItems(tip: boolean = true): void {
        History.searchHistories.value = [];
        History.writeHistory();
        if (tip) Tips.addTip({type: 'succeed', text: `删除全部历史记录 ×${History.searchHistories.value.length}条`, time: 1000})
    }

    public static visibleHistory(): string[][] {
        return History.searchHistories.value.slice(0, History.showHistory.value);
    }

    public static openURL(url: string): void {
        window.open(url, History.openMethod.value);
    }

    public static changeMethod(): void {
        History.openMethod.value = History.openMethod.value === "_self" ? "_blank" : "_self";
        settingConfig.setConfig(History.openMethod.value, "openMethod");
        settingConfig.writeConfig();
    };
}

export default History;