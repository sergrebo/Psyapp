import { z } from 'zod';

export const patientSchema = z.object({
  name: z.string()
    .min(3, { message: "El nombre debe tener al menos 3 caracteres" }),
  surname: z.string()
    .min(3, { message: "El apellido debe tener al menos 3 caracteres" }),
  dni: z.string()
    .regex(/^\d{8}$/, { message: "El DNI no es válido" }),
  birthDate: z.string()
    .iso.date({ message: "La fecha de nacimiento no es válida. Debe tener el formato YYYY-MM-DD" }),
  address: z.string(),
  phone: z.string()
    .e164({ message: "El número de teléfono no es válido. Debe tener el formato +5492991234567" }),
  email: z.string()
    .email({ message: "El formato de email es inválido" }),
  obaraSocial: z.string(),
  observations: z.string().optional(),
  sessions: z.number()
    .int({ message: "El número de sesiones debe ser un número entero" })
    .nonnegative({ message: "El número de sesiones no puede ser negativo" }),
})