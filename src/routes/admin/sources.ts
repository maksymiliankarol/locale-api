import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { extractEvents, getMarkdown } from "../../lib/events";
import { sourceSchema } from "../../lib/schema";

const sources = new Hono<{ Bindings: Env }>();

sources.post("/", zValidator("json", sourceSchema), async (c) => {
	const { city_id, name, url, category } = c.req.valid("json");

	if (!(await getMarkdown(c.env, url))) {
		return c.json({ error: "Browser Run could not read this page" }, 422);
	}

	// Selecting from cities inserts nothing if the city doesn't exist.
	const row = await c.env.DB.prepare(
		`INSERT INTO city_sources (city_id, name, url, category)
		 SELECT id, ?, ?, ? FROM cities WHERE id = ?
		 ON CONFLICT DO NOTHING RETURNING id`,
	)
		.bind(name, url, category, city_id)
		.first<{ id: number }>();

	return row
		? c.json(row, 201)
		: c.json({ error: "City not found or source already exists" }, 409);
});

sources.post("/:id/events", async (c) => {
	const source = await c.env.DB.prepare("SELECT url FROM city_sources WHERE id = ?")
		.bind(c.req.param("id"))
		.first<{ url: string }>();
	if (!source) {
		return c.json({ error: "Not found" }, 404);
	}
	return c.json(await extractEvents(c.env, source.url));
});

sources.delete("/:id", async (c) => {
	const row = await c.env.DB.prepare("DELETE FROM city_sources WHERE id = ? RETURNING id")
		.bind(c.req.param("id"))
		.first();

	return row ? c.body(null, 204) : c.json({ error: "Not found" }, 404);
});

export default sources;
