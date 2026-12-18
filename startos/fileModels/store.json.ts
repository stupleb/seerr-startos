import { FileHelper, smtpShape, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: './store.json' },
  z.looseObject({
    smtp: smtpShape,
    primaryUrl: z.string().nullable().catch(null),
    ntfyTopic: z.string().nullable().catch(null),
    remoteJellyfin: z.boolean().catch(false),
    arrServers: z
      .looseObject({
        radarr: z.number().nullable().catch(null),
        sonarr: z.number().nullable().catch(null),
      })
      .catch({ radarr: null, sonarr: null }),
  }),
)
