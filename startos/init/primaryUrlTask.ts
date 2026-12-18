import { primaryUrl } from '../actions/setPrimaryUrl'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const task = primaryUrl.setupTask('important', {
  reason: i18n(
    'Choose the address Seerr puts in the links in its notifications and emails',
  ),
})

export const primaryUrlTask = sdk.setupOnInit(async (effects, kind) => {
  if (
    kind === 'install' ||
    (await storeJson.read((s) => s.primaryUrl).const(effects))
  )
    await task.init(effects, kind)
})
