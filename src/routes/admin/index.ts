import { Hono } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import cities from "./cities";
import sources from "./sources";

const adminRoutes = new Hono<{ Bindings: Env }>();

adminRoutes.use((c, next) => bearerAuth<{ Bindings: Env }>({ token: c.env.ADMIN_KEY })(c, next));

adminRoutes.route("/cities", cities);
adminRoutes.route("/sources", sources);

export default adminRoutes;
