import { z } from 'zod';

export const roleSchema = z.object({
  name: z.string()
    .min(3, { message: "El nombre del rol debe tener al menos 3 caracteres" }),
});