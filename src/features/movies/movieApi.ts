import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Movie } from '../../shared/types'
import { searchMovies } from './omdb'

export const movieApi = createApi({
  reducerPath: 'movieApi',
  baseQuery: fakeBaseQuery<string>(),
  endpoints: (builder) => ({
    searchMovies: builder.query<Movie[], string>({
      queryFn: async (search: string, { signal }) => {
        try {
          return { data: await searchMovies(search, signal) }
        } catch (error) {
          return {
            error:
              error instanceof Error
                ? error.message
                : 'Terjadi kesalahan saat mencari film',
          }
        }
      },
      keepUnusedDataFor: 300,
    }),
  }),
})

export const { useSearchMoviesQuery } = movieApi
