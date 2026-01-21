require("./db.init");
const app = require("./app");

app.listen(3001, () => {
  console.log("Backend lancé sur http://localhost:3001");
});
