import * as z from 'zod'

export const CharacterStatusSchema = z.enum(['Alive', 'Dead', 'unknown'])

export const GenderSchema = z.enum(['Female', 'Male', 'Genderless', 'unknown'])

export const InfoSchema = z.object({
  name: z.string(),
  url: z.url().or(z.literal('')),
})

export const CharacterSchema = z.object({
  id: z.int(),
  name: z.string(),
  status: CharacterStatusSchema,
  species: z.string(),
  type: z.string(),
  gender: GenderSchema,
  origin: InfoSchema,
  location: InfoSchema,
  image: z.string(),
  episode: z.array(z.url()),
  url: z.url(),
  created: z.coerce.date(),
})

export const LocationSchema = z.object({
  id: z.int(),
  name: z.string(),
  type: z.string(),
  dimension: z.string(),
  residents: z.array(z.url()),
  url: z.url(),
  created: z.coerce.date(),
})

export const EpisodeSchema = z.object({
  id: z.int(),
  name: z.string(),
  air_date: z.coerce.date(),
  episode: z.string(),
  characters: z.array(z.url()),
  url: z.url(),
  created: z.coerce.date(),
})

const createResultSchema = <T extends z.ZodType>(schema: T) => {
  return z.object({
    info: z.object({
      count: z.int(),
      pages: z.int(),
      next: z.url().nullable(),
      prev: z.url().nullable(),
    }),
    results: z.array(schema),
  })
}

export const CharacterResultSchema = createResultSchema(CharacterSchema)

export const LocationResultSchema = createResultSchema(LocationSchema)

export const EpisodeResultSchema = createResultSchema(EpisodeSchema)
