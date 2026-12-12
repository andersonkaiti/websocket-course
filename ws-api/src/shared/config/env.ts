import { z } from 'zod'

const envSchema = z.object({
  CONNECTIONS_TABLE: z.string(),
  WEBSOCKETS_API: z.url(),
})

export const env = envSchema.parse(process.env)
