import type z from 'zod'
import type {
  CharacterResultSchema,
  CharacterSchema,
  CharacterStatusSchema,
  EpisodeResultSchema,
  EpisodeSchema,
  GenderSchema,
  LocationResultSchema,
  LocationSchema,
} from './schema'

export type CharacterStatus = z.infer<typeof CharacterStatusSchema>

export type Gender = z.infer<typeof GenderSchema>

export type Character = z.infer<typeof CharacterSchema>

export type Location = z.infer<typeof LocationSchema>

export type Episode = z.infer<typeof EpisodeSchema>

export type CharacterResult = z.infer<typeof CharacterResultSchema>

export type LocationResult = z.infer<typeof LocationResultSchema>

export type EpisodeResult = z.infer<typeof EpisodeResultSchema>

export type PaginationFilter = {
  page?: number
}

export type CharacterFilters = PaginationFilter & {
  name?: string
  species?: string
  location?: string
}

export const ApiErrors = {
  INVALID_FILTER: 'INVALID_FILTER',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  VERSION_ERROR: 'VERSION_ERROR',
} as const

export type ApiError = (typeof ApiErrors)[keyof typeof ApiErrors]
