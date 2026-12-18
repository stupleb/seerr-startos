import { sdk } from '../sdk'
import { configureSmtp } from './configureSmtp'
import { connectArrs } from './connectArrs'
import { connectJellyfin } from './connectJellyfin'
import { connectNtfy } from './connectNtfy'
import { disconnectNtfy } from './disconnectNtfy'
import { primaryUrl } from './setPrimaryUrl'
import { updateJellyfinAddress } from './updateJellyfinAddress'

export const actions = sdk.Actions.of()
  .addAction(connectJellyfin)
  .addAction(updateJellyfinAddress)
  .addAction(primaryUrl.action)
  .addAction(connectArrs)
  .addAction(connectNtfy)
  .addAction(disconnectNtfy)
  .addAction(configureSmtp)
