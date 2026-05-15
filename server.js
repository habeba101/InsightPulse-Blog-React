import jsonServer from "json-server";
import auth from "json-server-auth";
const app = jsonServer.create();
const router = jsonServer.router("db.json");
app.db = router.db;

const middlewares = jsonServer.defaults();
app.use(middlewares);
app.use(auth);
app.use(router);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
