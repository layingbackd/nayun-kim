import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'hc6umkwd',
    dataset: 'production'
  },
  deployment: {
    appId: 'nnzprn3ll49rt2sne2cluzlm',
    autoUpdates: true,
  },
})
