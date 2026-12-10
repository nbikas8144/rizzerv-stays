import { useEffect, useRef, useState } from 'react'
import { hotel } from '../data/websiteData'

const preferenceKey = 'rizzerv-welcome-sound'
const sessionKey = 'rizzerv-welcome-played'

export function useAudio() {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(preferenceKey) !== 'off' }
    catch { return true }
  })
  const [playing, setPlaying] = useState(false)
  const utterance = useRef(null)
  const available = typeof window !== 'undefined' &&
    typeof window.speechSynthesis?.speak === 'function' && 'SpeechSynthesisUtterance' in window

  function play() {
    if (!available) return
    const speech = window.speechSynthesis
    speech.cancel()
    const welcome = new SpeechSynthesisUtterance('Welcome to ' + hotel.name + '. ' + hotel.tagline)
    welcome.lang = 'en-IN'
    welcome.rate = 0.9
    welcome.onstart = () => setPlaying(true)
    welcome.onend = welcome.onerror = () => {
      if (utterance.current === welcome) {
        utterance.current = null
        setPlaying(false)
      }
    }
    utterance.current = welcome
    speech.speak(welcome)
  }

  useEffect(() => {
    if (!enabled || !available) return
    try {
      if (sessionStorage.getItem(sessionKey)) return
    } catch {
      // The first interaction still unlocks playback.
    }

    function welcomeOnInteraction(event) {
      if (event.target.closest?.('[data-sound-control]')) return
      document.removeEventListener('click', welcomeOnInteraction)
      try { sessionStorage.setItem(sessionKey, '1') } catch { /* optional storage */ }
      play()
    }

    document.addEventListener('click', welcomeOnInteraction)
    return () => document.removeEventListener('click', welcomeOnInteraction)
  }, [enabled, available])

  function toggle() {
    const next = !enabled
    setEnabled(next)
    try {
      localStorage.setItem(preferenceKey, next ? 'on' : 'off')
      sessionStorage.setItem(sessionKey, '1')
    } catch { /* optional storage */ }
    if (next) play()
    else if (available) {
      window.speechSynthesis.cancel()
      setPlaying(false)
    }
  }

  function replay() {
    if (!enabled || !available) return
    try { sessionStorage.setItem(sessionKey, '1') } catch { /* optional storage */ }
    play()
  }

  return { enabled, playing, available, toggle, replay }
}
