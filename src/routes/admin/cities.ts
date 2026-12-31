import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { citySchema } from "../../lib/schema";

const cities = new Hono<{ Bindings: Env }>();

cities.post("/", zValidator("json", citySchema), async (c) => {
	const { name, label, country_code } = c.req.valid("json");

	const row = await c.env.DB.prepare(
		"INSERT INTO cities (name, label, country_code) VALUES (?, ?, ?) ON CONFLICT(name) DO NOTHING RETURNING id",
	)
		.bind(name, label, country_code)
		.first<{ id: number }>();

	return row ? c.json(row, 201) : c.json({ error: "City already exists" }, 409);
});

cities.delete("/:id", async (c) => {
	const row = await c.env.DB.prepare("DELETE FROM cities WHERE id = ? RETURNING id")
		.bind(c.req.param("id"))
		.first();

	return row ? c.body(null, 204) : c.json({ error: "Not found" }, 404);
});

cities.get("/:id/sources", async (c) => {
	const { results } = await c.env.DB.prepare(
		`SELECT s.id, s.name, s.url, s.category, c.label, c.country_code FROM city_sources s
		 JOIN cities c ON c.id = s.city_id WHERE s.city_id = ?`,
	)
		.bind(c.req.param("id"))
		.all<{
			id: number;
			name: string;
			url: string;
			category: string;
			label: string;
			country_code: string;
		}>();

	return c.json(results);
});

export default cities;
