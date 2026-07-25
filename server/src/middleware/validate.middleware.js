export const validate = (schema) => {
  return async (req, res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      return res.status(400).json({
        success: false,
        errors: err.issues,
      });
    }
  };
};