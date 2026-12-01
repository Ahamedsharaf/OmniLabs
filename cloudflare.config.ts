import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '245d47896c915ebccfc868f98fa43fe6',
  worker: {
    name: 'orsenlabs',
    entrypoint: './src/worker/index.ts',
    compatibilityDate: '2026-11-23',
    assets: {
      htmlHandling: 'drop-trailing-slash',
      notFoundHandling: '404-page',
      runWorkerFirst: ['/*', '!/assets/*', '!/images/*', '!/fonts/*', '!/videos/*', '!/downloads/*'],
    },
    env: {
      ASSETS: bindings.assets(),
      CMS_DB: bindings.d1({ name: 'orsenlabs-cms', id: '64c8fb3d-7812-453f-adc8-7cab207f9997' }),
      CMS_MEDIA: bindings.r2({ name: 'orsenlabs-cms-media' }),
    },
    observability: { enabled: true, traces: { enabled: true, headSamplingRate: 0.1 } },
  },
});
