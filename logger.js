// MIDDLEWARE: konobar na ulazu, beleži svaki zahtev
const logger = (req, res, next) => {
  const method = req.method;
  const url = req.url;
  const time = new Date().toLocaleTimeString('sr-RS');
  console.log(`[${time}] ${method} ${url}`);
  next(); // pusti gosta dalje
};

module.exports = logger;