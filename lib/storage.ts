import type { TripData, Participant, Expense, Payment, Trip } from "./types"

const STORAGE_KEY = "expense-ledger-data"
const TRIPS_STORAGE_KEY = "expense-ledger-trips"
const AUTH_STORAGE_KEY = "expense-ledger-auth"

export const getStoredData = (): TripData => {
  if (typeof window === "undefined") {
    return getDefaultData()
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const data = JSON.parse(stored)
      // Migrate USD to INR if needed
      if (data.currency === "USD") {
        data.currency = "INR"
      }
      return data
    }
  } catch (error) {
    console.error("Error reading from localStorage:", error)
  }

  return getDefaultData()
}

export const saveData = (data: TripData): void => {
  if (typeof window === "undefined") return

  try {
    const updatedData = {
      ...data,
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData))
  } catch (error) {
    console.error("Error saving to localStorage:", error)
  }
}

export const clearData = (): void => {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY)
}

const getDefaultData = (): TripData => ({
  participants: [],
  expenses: [],
  payments: [],
  tripName: "My Trip",
  currency: "INR",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
})

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export const formatCurrency = (amount: number, currency = "INR"): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export const roundToTwoDecimals = (amount: number): number => {
  return Math.round(amount * 100) / 100
}

// Trip management functions
export const getStoredTrips = (): Trip[] => {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const stored = localStorage.getItem(TRIPS_STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error("Error reading trips from localStorage:", error)
  }

  return []
}

export const saveTrips = (trips: Trip[]): void => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(TRIPS_STORAGE_KEY, JSON.stringify(trips))
  } catch (error) {
    console.error("Error saving trips to localStorage:", error)
  }
}

export const addTrip = (trip: Omit<Trip, "id" | "createdAt">): Trip => {
  const newTrip: Trip = {
    ...trip,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }

  const trips = getStoredTrips()
  trips.push(newTrip)
  saveTrips(trips)

  return newTrip
}

export const deleteTrip = (tripId: string): void => {
  const trips = getStoredTrips()
  const filteredTrips = trips.filter((trip) => trip.id !== tripId)
  saveTrips(filteredTrips)
}

export const updateTrip = (tripId: string, updates: Partial<Trip>): void => {
  const trips = getStoredTrips()
  const updatedTrips = trips.map((trip) =>
    trip.id === tripId ? { ...trip, ...updates } : trip
  )
  saveTrips(updatedTrips)
}

// Authentication functions
export interface AuthUser {
  email: string
  name: string
  loggedInAt: string
}

export const saveAuthUser = (user: AuthUser): void => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  } catch (error) {
    console.error("Error saving auth user to localStorage:", error)
  }
}

export const getAuthUser = (): AuthUser | null => {
  if (typeof window === "undefined") {
    return null
  }

  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error("Error reading auth user from localStorage:", error)
  }

  return null
}

export const clearAuthUser = (): void => {
  if (typeof window === "undefined") return
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

export const isAuthenticated = (): boolean => {
  return getAuthUser() !== null
}
