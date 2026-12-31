import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useFragmentScroll() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    let id: string
    try {
      id = decodeURIComponent(hash.slice(1))
    } catch {
      return
    }
    document.getElementById(id)?.scrollIntoView()
  }, [pathname, hash])
}
