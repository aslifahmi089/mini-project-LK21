export type Movie = {
  Title: string
  Year: string
  imdbID: string
  Poster: string
  Type?: string
}

export type OmdbSearchResponse = {
  Response: 'True' | 'False'
  Search?: Movie[]
  Error?: string
}

export type Booking = {
  id: string
  date: string
  imdbID: string
  title: string
  year: string
  poster: string
  jml: number
  htm: number
  total: number
}

export type BookingDay = {
  date: string
  bookings: Booking[]
  totalTiket: number
  totalPendapatan: number
}
