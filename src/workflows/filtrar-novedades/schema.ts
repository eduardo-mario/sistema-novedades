import { z } from 'zod';

export const inputSchema = z.strictObject({
  eventId: z.string().min(1),
  /** El día en que se te cuenta lo filtrado (AAAA-MM-DD). */
  dia: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** Si al terminar te manda el resumen al móvil. */
  avisar: z.boolean(),
  /** Fuentes que no se han podido leer, para contarlo en el aviso. */
  fallidas: z.array(z.string()).default([]),
});

export const outputSchema = z.object({ revisadas: z.number().int(), pasan: z.number().int() });
