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

export const categories = [
	"music", "theatre", "comedy", "film", "art",
	"talks", "family", "sport", "food", "mixed",
] as const;

// music (concerts, club nights)
// theatre (plays, musicals, opera, dance)
// comedy (stand-up, improv, cabaret)
// film (screenings, film festival)
// art (exhibitions, museums, galleries)
// talks (lectures, workshops, book meetings)
// family (events mainly for parents and children)
// sport (matches, races, active events)
// food (food festivals, markets, tastings)
// mixed (general listings with many types)

export const sourceSchema = z.object({
	city_id: z.number().int().positive(),
	name: z.string().trim().min(1).max(200),
	url: z.httpUrl().max(500),
	category: z.enum(categories),
});

export const eventSchema = z.object({
	title: z.string(),
	start: z.string().describe("Start date as YYYY-MM-DD"),
	end: z.string().describe("End date as YYYY-MM-DD, same as start for one-day events"),
	url: z.string().describe("Link exactly as written on the page"),
});
