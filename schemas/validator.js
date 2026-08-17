// Este middleware recibe cualquier esquema de Zod, valida el req.body y, si falla, formatea los errores automáticamente para el frontend
export const validateSchema = (squema) => (req, res, next) => {
  const result =squema.safeParse(req.body);

  if (!result.success) {
    console.log(result.error.issues);
    const formattedErrors = result.error.issues.map((err) => ({
      field: err.path.join('.'),
      message: err.message,
    }));

    return res.status(400).json({ errors: formattedErrors });
  }

  // Sobreescribe el body con los datos validados y limpiados por Zod
  req.body = result.data;
  next();
};