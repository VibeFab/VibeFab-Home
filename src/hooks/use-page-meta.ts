import { useEffect } from 'react'
import { site } from '@/config/site'

export function usePageMeta(title?: string, description = site.description, noIndex = false) {
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : site.name
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="robots"]')?.setAttribute(
      'content', noIndex ? 'noindex, follow' : 'index, follow',
    )
  }, [title, description, noIndex])
}
