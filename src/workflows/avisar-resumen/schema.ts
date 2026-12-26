import { z } from 'zod';

export const inputSchema = z.strictObject({
  eventId: z.string().min(1),
  dia: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  fallidas: z.array(z.string()).default([]),
  sinFiltrar: z.number().int().min(0).default(0),
});
export const outputSchema = z.object({ pasan: z.number().int(), resumen: z.string(), aviso: z.enum(['enviado', 'sin-configurar']) });
