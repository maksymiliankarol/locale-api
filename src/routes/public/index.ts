import { Hono } from "hono";

const publicRoutes = new Hono<{ Bindings: Env }>();

publicRoutes.get("/", (c) => c.text("Metalogrom Events API"));

export default publicRoutes;
