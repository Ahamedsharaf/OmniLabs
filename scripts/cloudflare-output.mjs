import { copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { loadAndParseConfig } from '@cloudflare/config';
import { cleanBuildOutputDir, getWorkerBundleDir, writeAssets, writeRootConfig, writeWorkerConfig } from '@cloudflare/build-output-utils';

const root = process.cwd();
const buildContext = { isPreview: false };
const { result } = await loadAndParseConfig(path.join(root, 'cloudflare.config.ts'), buildContext);
if (!result.success) throw new Error('Cloudflare config is invalid: ' + result.error.message);
const { accountId, worker } = result.data;
if (!worker) throw new Error('No Worker is configured.');
await cleanBuildOutputDir(root);
const directory = getWorkerBundleDir(root);
await mkdir(directory, { recursive: true });
await copyFile(path.join(root, '.cloudflare/bundle/worker.mjs'), path.join(directory, 'worker.mjs'));
await writeAssets({ root, sourceDirectory: path.join(root, 'dist') });
await writeWorkerConfig({
  root, config: worker,
  manifest: { type: 'complete', mainModule: 'worker.mjs', modules: { 'worker.mjs': { type: 'esm' } } },
});
await writeRootConfig({ root, settings: { accountId }, buildContext });
