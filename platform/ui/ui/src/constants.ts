import { useProps, useEvents } from '@wippy-fe/webcomponent-vue'
import type { ComponentProps } from './types.ts'

export interface Events {
  load: undefined
  unload: undefined
  error: { message: string, error: unknown }
  invalid: { message: string }
}

// The branding form element: done reports whether a setting changed, change
// carries each unsaved edit for a host preview.
export interface BrandingEvents extends Events {
  done: { changed: boolean }
  skip: undefined
  back: undefined
  change: { logo_url: string, layout: 'vertical' | 'horizontal' }
}

export const useComponentProps = () => useProps<ComponentProps>()
export const useComponentEvents = () => useEvents<Events>()
export const useBrandingEvents = () => useEvents<BrandingEvents>()
