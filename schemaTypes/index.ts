import { socialLinks } from './socialLinks'
import { song } from './song'
import { setList } from './setList'
import { artist } from './artist'
import { venue } from './venue'
import { performanceEvent } from './performanceEvent'

export const schemaTypes = [
  // Object types (reusable, not standalone documents)
  socialLinks,
  setList,
  // Document types
  song,
  artist,
  venue,
  performanceEvent,
]
