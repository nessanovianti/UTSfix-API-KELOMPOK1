const parseId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      status: 'error',
      message: 'Parameter id harus berupa bilangan bulat positif',
    });
  }
  req.parsedId = id;
  next();
};

module.exports = parseId;
