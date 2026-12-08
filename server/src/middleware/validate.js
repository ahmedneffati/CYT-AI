import { HttpError } from './error.js';

// Valide req.body avec un schéma Zod et remplace le corps par la version nettoyée.
export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
    return next(new HttpError(400, 'Merci de vérifier le formulaire', details));
  }
  req.body = result.data;
  next();
};
