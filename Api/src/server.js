import app from "./app.js";
import { load } from "./db.js";
await load();
const port = process.env.port || 3000;
app.listen(port, () => {
  console.log(`server running on http://localhost:${port}`);
});
