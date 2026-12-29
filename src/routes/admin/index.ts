import { Hono } from "hono";
import { bearerAuth } from "hono/bearer-auth";

const adminRoutes = new Hono<{ Bindings: Env }>();

adminRoutes.use((c, next) => bearerAuth<{ Bindings: Env }>({ token: c.env.ADMIN_KEY })(c, next));

export default adminRoutes;
