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
const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');
const { spawn } = require('node:child_process');

const DEFAULT_PORT = 4288;
const portArg = Number((process.argv.find((arg) => /^--port=\d+$/.test(arg)) || '').replace('--port=', ''));
const PORT = Number(process.env.PORT || portArg || DEFAULT_PORT);

function ensurePortAvailable(port) {
  return new Promise((resolve, reject) => {
    const net = require('node:net');
    const tester = net.createServer();
    tester.once('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        resolve(false);
        return;
      }
      reject(error);
    });
    tester.once('listening', () => {
      tester.once('close', () => resolve(true));
      tester.close();
    });
    tester.listen(port, '127.0.0.1');
  });
}

async function killProcessOnPort(port) {
  const { execSync } = require('node:child_process');
  try {
    if (process.platform === 'win32') {
      const output = execSync(`netstat -ano -p tcp | findstr :${port}`, { encoding: 'utf8' });
      const pid = [...output.matchAll(/\s(\d+)\s*$/gm)].map((match) => Number(match[1]))[0];
      if (pid) {
        execSync(`taskkill /F /PID ${pid}`);
        console.log(`已结束占用端口 ${port} 的进程 PID=${pid}`);
      }
    } else {
      const output = execSync(`lsof -ti tcp:${port}`, { encoding: 'utf8' }).trim();
      if (output) {
        for (const pid of output.split(/\s+/).filter(Boolean)) {
          execSync(`kill -9 ${pid}`);
        }
        console.log(`已结束占用端口 ${port} 的进程 PID=${output}`);
      }
    }
  } catch (error) {
    // 端口未占用或命令不存在时忽略，避免阻断正常启动
  }
}

(async () => {
  const free = await ensurePortAvailable(PORT);
  if (!free) {
    await killProcessOnPort(PORT);
  }

  const app = express();
  app.use((req, res, next) => {
      console.log(`收到请求: ${req.method} ${req.url}`);
      next();
  });

  app.use(cors());

  app.get('/fetch-meta', async (req, res) => {
      const { url } = req.query;

      if (!url) {
          return res.status(400).json({ error: 'Missing URL parameter' });
      }

      try {
          const response = await axios.get(url, { timeout: 10000 });
          const html = response.data;

          const $ = cheerio.load(html);

          const title = $('title').text() || new URL(url).hostname;
          const icon = $('link[rel$="icon"]').attr('href') || `${new URL(url).origin}/favicon.ico`;
          const description = $('meta[name="description"]').attr('content') || '';

          res.json({ title, icon, description });
      } catch (error) {
          console.error('Error fetching URL:', error);
          const fallbackUrl = new URL(String(req.query.url));
          res.json({
              title: fallbackUrl.hostname,
              icon: `${fallbackUrl.origin}/favicon.ico`,
              description: '',
              error: 'Failed to fetch URL'
          });
      }
  });

  /*app.get('/translate', async (req, res) => {
      const { word } = req.query;

      const response = await axios.post(`https://fanyi.baidu.com/mtpe-individual/transText?query=${word}&lang=en2zh`);
      const html = response.data;

      const $ = cheerio.load(html);

      const Chinese = $('#trans-selection').children().first().children().first().text();
      res.json({ html });
  });*/

  app.listen(PORT, '127.0.0.1', () => {
      console.log(`Proxy server running on http://127.0.0.1:${PORT}`);
  });
})();