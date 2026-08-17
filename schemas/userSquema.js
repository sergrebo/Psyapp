import { z } from 'zod';

export const userSchema = z.object({
  name: z.string()
    .min(3, { message: "El nombre debe tener al menos 3 caracteres" }),
  email: z.string()
    .email({ message: "El formato de email es inválido" }),
  password: z.string()
    .min(6, { message: "La contraseña debe tener al menos 6 caracteres" })
    .refine((val) => /[a-z]/.test(val), { message: "Debe contener al menos una letra minúscula" })
    .refine((val) => /[A-Z]/.test(val), { message: "Debe contener al menos una letra mayúscula" })
    .refine((val) => /[0-9]/.test(val), { message: "Debe contener al menos un número" })
    .refine((val) => /[!@#$%^&*?]/.test(val), { message: "Debe contener al menos un carácter especial (! @ # $ % ^ & * ? )" }),
  roleId: z.string(),
});