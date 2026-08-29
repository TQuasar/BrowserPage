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

/**
 * The async function `requestURL` to fetch the metadata of website from the local server.
 * When the request fails, it will infer the name and icon and return.
 * @param url
 * @returns {Promise<any>}
 */
const LOCAL_PROXY_PORT = 4288;

async function requestURL(url: string): Promise<{url: string, ico: string, name: string}> {
    const urlObj = (()=>{
        try {
            return new URL(url);
        } catch (e) {
            throw e;
        }
    })();

    const response = await (await fetch(
        `http://127.0.0.1:${LOCAL_PROXY_PORT}/fetch-meta?url=${encodeURIComponent(url)}`
    )).json();

    if (response.error) return {
        "url": url,
        "ico": urlObj.origin + "/favicon.ico",
        "name": urlObj.hostname.split(".").slice(0, -1).join(".")
    }

    return {"url": url, "ico": response.icon, "name": response.title};
}
// await requestURL("https://www.doubao.com/");

export default requestURL;
//document.querySelector("link[rel$='icon']")["href"]