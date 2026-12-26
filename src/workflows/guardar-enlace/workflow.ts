import { z } from 'zod';
import { defineWorkflow } from '../../runtime/workflow.ts';
import { guardarNuevas, guardarVeredictos, idDe } from '../../modules/novedades/index.ts';
import { inputSchema, outputSchema } from './schema.ts';

/** Lo que llega por el webhook guardar-enlace: un enlace que te mandas tú (desde el móvil, por ejemplo) y que pasa siempre: ya lo has elegido tú. */
export default defineWorkflow({
  name: 'guardar-enlace', version: 1, input: inputSchema, output: outputSchema,
  eventId: input => input.eventId,
  async run({ input, step, external, datos, lector }) {
    const titulo = await external('leer-titulo', z.string(), () => lector.titulo(input.url));
    const nuevas = await step('guardar', z.array(z.string()), () => guardarNuevas(datos, [{
      fuente: 'Enlace guardado', dia: input.dia, leidas: [{ titulo, url: input.url, publicada: null, resumen: '' }],
    }]));
    // Vale también si ya había llegado por una fuente y el filtro lo descartó.
    await step('marcar', z.number(), () => guardarVeredictos(datos, [{ id: idDe(input.url), pasa: true, motivo: 'Lo guardaste tú.' }], input.dia));
    return { titulo, nueva: nuevas.length > 0 };
  },
});
