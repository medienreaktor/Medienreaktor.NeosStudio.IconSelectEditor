import { useEffect, useState } from 'react'
import {
  translate,
  translationsLoaded,
  type TranslateArgs,
} from '@medienreaktor/neos-studio'

/**
 * This package's UI strings, through the plugin API: the shell has loaded the
 * XLIFF bundle already, and it carries this package's
 * "Medienreaktor.NeosStudio.IconSelectEditor:Main" source (auto-included from
 * Configuration/Settings.yaml). Call sites pass the bare trans-unit id plus
 * the English source text, which is what shows before the bundle arrives or
 * when a locale has no translation.
 */

const OWN_SOURCE = 'Medienreaktor.NeosStudio.IconSelectEditor:Main'

export type { TranslateArgs }

let loaded = false
void translationsLoaded().then(() => {
  loaded = true
})

/**
 * Translate one of this package's UI strings. Pass a fully-qualified
 * "Package:Source:id" to reuse a label from elsewhere. Plain function, not a
 * hook - pair with {@link useI18nReady} once per component so the component
 * re-renders when the bundle lands.
 */
export function t(id: string, fallback: string, args?: TranslateArgs): string {
  return translate(
    id.includes(':') ? id : `${OWN_SOURCE}:${id}`,
    fallback,
    args,
  )
}

/** Re-renders the calling component once the XLIFF bundle has loaded. */
export function useI18nReady(): void {
  const [, forceRender] = useState(0)
  useEffect(() => {
    if (loaded) return
    let active = true
    void translationsLoaded().then(() => {
      if (active) forceRender((n) => n + 1)
    })
    return () => {
      active = false
    }
  }, [])
}
