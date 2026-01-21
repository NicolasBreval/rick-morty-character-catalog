import { create } from 'zustand'
import { type Character, type CharacterFilters, ApiErrors } from './model'
import { CharacterResultSchema } from './schema'

interface DataState<T, F> {
  // State variables
  data: T[]
  pages: number
  current: number | null
  next: number | null
  prev: number | null
  firstLoading: boolean
  isLoading: boolean
  error: string | null
  lastFilter: F | null

  // Actions
  fetchData: (filter: F) => Promise<void>
  setPage: (page: number) => Promise<void>
  reset: () => void
}

interface CharactersDataState extends DataState<Character, CharacterFilters> {}

export const useApiStore = create<CharactersDataState>((set, get) => ({
  data: [],
  pages: 0,
  current: null,
  next: null,
  prev: null,
  firstLoading: true,
  isLoading: false,
  error: null,
  lastFilter: null,

  fetchData: async (filter: CharacterFilters) => {
    set({ isLoading: true, error: null })

    try {
      const strFilters = Object.entries(filter)
        .filter(([key]) => key !== 'location')
        .map(([key, value]) => `${key}=${value}`)
        .join('&')
      const response = await fetch(import.meta.env.VITE_API_URL + '/character?' + strFilters)

      if (!response.ok) {
        if (response.status === 404) {
          set({
            data: [],
            pages: 0,
            current: 0,
            next: null,
            prev: null,
            lastFilter: filter,
          })
        } else {
          throw new Error(ApiErrors.UNKNOWN_ERROR)
        }
      }

      const body = await response.json()
      const { data, error } = CharacterResultSchema.safeParse(body)

      if (!error) {
        set({
          data:
            data.results?.filter(
              (character) =>
                !filter.location ||
                character.location?.name.toLowerCase().includes(filter.location),
            ) || [],
          pages: data.info.pages,
          current: filter.page || 1,
          next: data.info.next ? Number(new URL(data.info.next).searchParams.get('page')) : null,
          prev: data.info.prev ? Number(new URL(data.info.prev).searchParams.get('page')) : null,
          lastFilter: filter,
        })
      } else {
        console.error('Error on response schema', error)
        throw new Error(ApiErrors.VERSION_ERROR)
      }
    } catch (err) {
      console.error(err)
      set({
        error: err instanceof Error ? err.message : ApiErrors.UNKNOWN_ERROR,
        isLoading: false,
      })
    } finally {
      set({
        firstLoading: false,
      })
    }
  },

  setPage: async (page: number) => {
    const newFilter = { ...get().lastFilter, page }

    await get().fetchData(newFilter)
  },

  reset: () => set({ data: [], isLoading: false, error: null }),
}))
