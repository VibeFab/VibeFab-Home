import { useEffect, useState } from 'react'

const storageKey = 'vibefab-theme'
const systemDark = '(prefers-color-scheme: dark)'

function readTheme(): 'light' | 'dark' | null {
  try {
    const value = localStorage.getItem(storageKey)
    return value === 'dark' || value === 'light' ? value : null
  } catch {
    return null
  }
}

export function useTheme() {
  const [preference, setPreference] = useState(readTheme)
  const [darkSystem, setDarkSystem] = useState(() => matchMedia(systemDark).matches)
  const theme = preference ?? (darkSystem ? 'dark' : 'light')

  useEffect(() => {
    const media = matchMedia(systemDark)
    const update = () => setDarkSystem(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setPreference(next)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // The theme stays active for the current session when storage is unavailable.
    }
  }

  return { theme, toggleTheme }
}
