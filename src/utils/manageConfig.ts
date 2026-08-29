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

import JSONPath from "@utils/JSONPath";
import {reactive, toRef} from "vue";

type jsonRecord = {
    [key: string]: any;
}
type path = string | number;

class ManageConfig {
    constructor(nameSpace: string, initConfig: object) {
        this.nameSpace = nameSpace;
        this.initConfig = reactive(initConfig);
    }

    private readonly initConfig: object;
    private userConfig: object = reactive({});
    private readonly nameSpace: string;

    private abbrPathMap: Map<string, path[]> = new Map();

    public readConfig(): void {
        const storage: object = JSON.parse(<string>localStorage.getItem(this.nameSpace));
        this.userConfig = reactive(<object>JSONPath.completeObject(storage, this.initConfig));
        this.writeConfig();
    }

    public getConfig(...path: path[]) {
        const newPath: path[] = this.completePath(path);
        let thisObj: jsonRecord = this.userConfig;
        const name = newPath.pop()!;
        for (const key of newPath) {
            thisObj = thisObj[key];
        }
        return toRef(thisObj, name);
    }

    public setConfig(value: any, ...path: path[]): void {
        const newPath: path[] = this.completePath(path);
        const name: string = <string>newPath.pop();
        let thisObj: any = this.userConfig;
        for (const key of newPath) {
            thisObj = thisObj[key];
        }
        thisObj[name] = value;
    }

    public writeConfig(): void {
        localStorage.setItem(this.nameSpace, JSON.stringify(this.userConfig));
    }

    public clearConfig(): void {
        localStorage.removeItem(this.nameSpace);
    }

    public resetConfig(): void {
        Object.assign(this.userConfig, this.initConfig);
    }

    private completePath(paths: path[]): path[] {
        const thisPath: path[] = [];
        let query: path[] | null = null;
        let queryIndex: number = 0;

        let i: number = 0;
        for (const path of paths) {
            thisPath.push(path);
            const string: string = JSON.stringify(thisPath);

            if (this.abbrPathMap.has(string)) {
                query = this.abbrPathMap.get(string)!;
                queryIndex = i;
            }

            i++;
        }
        if (query) {
            const copy = JSON.parse(JSON.stringify(query));
            copy.push(...paths.slice(queryIndex+1));
            return copy;
        } else {
            return thisPath;
        }
    }

    public abbrPath(abbr: path[], explanation: path[]): void {
        this.abbrPathMap.set(JSON.stringify(abbr), explanation);
    }
}

export default ManageConfig;