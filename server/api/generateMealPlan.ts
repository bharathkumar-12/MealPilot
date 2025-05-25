import OpenAI from "openai";

const config = useRuntimeConfig();
const openai = new OpenAI({ apiKey: config.OPENAI_API_KEY });

export default defineEventHandler(async (event) => {
	const { diet, ingredients, calories } = await readBody(event);

	const prompt = `
    Provide a one-day meal plan (breakfast, lunch, dinner) for a ${diet} diet.
    Available ingredients: ${ingredients}.
    Daily calories: ${calories}.
    Provide simple instructions for each meal.
  `;

	try {
		const completion = await openai.chat.completions.create({
			messages: [{ role: "user", content: prompt }],
			model: "gpt-4o",
		});

		return { plan: completion.choices[0].message.content };
	} catch (error) {
		return { error: error.message };
	}
});
