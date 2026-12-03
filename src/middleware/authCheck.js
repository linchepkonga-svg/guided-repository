function authCheck(req, res, next) {
  console.log('3. Running authCheck middleware');
  const apiKey = req.get('x-api-key');

  if (!apiKey || apiKey !== 'secret-123') {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized: missing or invalid x-api-key header'
    });
  }

  next();
}

module.exports = authCheck;