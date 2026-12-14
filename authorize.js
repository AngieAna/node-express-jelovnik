// MIDDLEWARE: čuvar na vratima — pušta samo onog ko ima "propusnicu"
const authorize = (req, res, next) => {
  const { user } = req.query;

  if (user === 'ana') {
    req.user = { name: 'Ana', role: 'admin' }; // zapisujemo ko je ušao
    next(); // pusti dalje
  } else {
    res.status(401).json({ message: 'Nemaš pristup' });
  }
};

module.exports = authorize;