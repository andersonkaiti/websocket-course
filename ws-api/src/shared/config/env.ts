import { z } from 'zod'

const envSchema = z.object({
  CONNECTIONS_TABLE: z.string(),
})

export const env = envSchema.parse(process.env)
