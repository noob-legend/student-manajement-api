import joi from "joi";

export const validasi = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);

  if (error) {
    res.status(400).json({ error: error.details[0].message });
  }
  next();
};
export default validasi;
