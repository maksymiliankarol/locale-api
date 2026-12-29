import { Hono } from "hono";
import adminRoutes from "./routes/admin";
import publicRoutes from "./routes/public";

const app = new Hono<{ Bindings: Env }>();

app.route("/", publicRoutes);
app.route("/admin", adminRoutes);

export default app;
