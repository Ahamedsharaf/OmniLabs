import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { generateRuntimeTypes } from '@cloudflare/runtime-types';
import config from '../cloudflare.config.ts';

const file = '.cloudflare/worker-runtime.d.ts';
const existingContent = await readFile(file, 'utf8').catch(() => undefined);
const { runtimeTypes, runtimeHeader, isCached } = await generateRuntimeTypes({
  compatibilityDate: config.worker.compatibilityDate,
  compatibilityFlags: config.worker.compatibilityFlags,
  existingContent,
});
if (!isCached) {
  await mkdir('.cloudflare', { recursive: true });
  await writeFile(file, runtimeHeader + '\n' + runtimeTypes);
}
