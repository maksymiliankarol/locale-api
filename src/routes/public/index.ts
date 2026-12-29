import { Hono } from "hono";

const publicRoutes = new Hono<{ Bindings: Env }>();

publicRoutes.get("/", (c) => c.text("Metalogrom Locale API"));

export default publicRoutes;
