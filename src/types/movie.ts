export interface MovieSearchItem {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

export interface OmdbSearchResponse {
  Response: 'True' | 'False'
  Search?: MovieSearchItem[]
  totalResults?: string
  Error?: string
}

export interface MovieDetail {
  Title: string
  Year: string
  Rated: string
  Runtime: string
  Genre: string
  Plot: string
  Poster: string
  imdbRating: string
  imdbID: string
  Response: 'True' | 'False'
  Error?: string
}

export interface BookingEntry {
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

export interface DayGroup {
  date: string
  entries: BookingEntry[]
  totalTiket: number
  totalPendapatan: number
}
