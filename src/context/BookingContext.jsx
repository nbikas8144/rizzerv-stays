import { createContext, useContext, useEffect, useState } from 'react'

const BookingContext = createContext(null)
const storageKey = 'rizzerv-stay-preferences'
const defaults = { checkIn: '', checkOut: '', guests: '2' }

function readPreferences() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey))
    if (saved) return { ...defaults, ...saved }
  } catch {
    // The current page remains usable when browser storage is unavailable.
  }
  return defaults
}

export function BookingProvider({ children }) {
  const [preferences, setPreferences] = useState(readPreferences)

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(preferences))
    } catch {
      // React state preserves the choices during navigation.
    }
  }, [preferences])

  return <BookingContext.Provider value={{ preferences, setPreferences }}>{children}</BookingContext.Provider>
}

export const useBooking = () => useContext(BookingContext)
