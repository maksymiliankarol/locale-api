import { z } from "zod";

export const citySchema = z.object({
	name: z
		.string()
		.max(100)
		.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use a lowercase slug, e.g. new-york"),
	label: z.string().trim().min(1).max(200),
	country_code: z
		.string()
		.trim()
		.toUpperCase()
		.regex(/^[A-Z]{2}$/, "Use a 2-letter country code"),
});

export const sourceSchema = z.object({
  city_id: z.number().int().positive(),
  name: z.string().trim().min(1).max(200),
  url: z.httpUrl().max(500),
});

export const eventSchema = z.object({
	title: z.string(),
	start: z.string().describe("Start date as YYYY-MM-DD"),
	end: z.string().describe("End date as YYYY-MM-DD, same as start for one-day events"),
	url: z.string().describe("Link exactly as written on the page"),
});
