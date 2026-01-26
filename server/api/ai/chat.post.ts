import OpenAI from 'openai';

const config = useRuntimeConfig();

export default defineEventHandler(async (event) => {
  const { messages, context } = await readBody(event);

  const apiKey = config.OPENAI_API_KEY;

  // No API key - return mock response
  if (!apiKey || apiKey === 'sk-your-openai-api-key-here') {
    return {
      mock: true,
      response: getMockResponse(messages),
    };
  }

  const openai = new OpenAI({ apiKey });
  const systemPrompt = buildSystemPrompt(context);

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const content = completion.choices[0]?.message?.content || '';
    return { mock: false, response: parseAIResponse(content) };
  } catch (error) {
    const err = error as Error;
    const errorMessage = err?.message || 'AI request failed';

    // Handle auth errors (invalid key) - fall back to mock
    if (
      errorMessage.includes('401') ||
      errorMessage.includes('Unauthorized') ||
      errorMessage.includes('invalid_api_key') ||
      errorMessage.includes('API key')
    ) {
      return {
        mock: true,
        response: getMockResponse(messages),
      };
    }

    // For other errors, still provide mock response instead of failing
    return {
      mock: true,
      response: getMockResponse(messages),
    };
  }
});

function buildSystemPrompt(context?: {
  goal?: string;
  cuisine?: string;
  budget?: string;
  time?: string;
}) {
  const base = `You are MealPilot, an intelligent AI meal planning assistant. You provide:
- Personalized meal recommendations with clear reasoning
- Nutritional insights and health benefits
- Practical cooking tips and time estimates
- Budget-conscious alternatives when relevant

Always respond in valid JSON format with this structure:
{
  "type": "meal_plan" | "insight" | "explanation" | "conversation",
  "title": "Brief title",
  "summary": "1-2 sentence overview",
  "meals": [{ "name": "", "description": "", "calories": 0, "prepTime": "", "tags": [] }],
  "insights": [{ "label": "", "value": "", "trend": "up" | "down" | "neutral" }],
  "explanation": "Detailed reasoning if relevant",
  "followUp": ["Suggested follow-up question 1", "Question 2"]
}

Be concise, helpful, and data-driven. Explain WHY you suggest things.`;

  if (context) {
    const parts = [];
    if (context.goal) parts.push(`User goal: ${context.goal}`);
    if (context.cuisine) parts.push(`Preferred cuisine: ${context.cuisine}`);
    if (context.budget) parts.push(`Budget: ${context.budget}`);
    if (context.time) parts.push(`Available time: ${context.time}`);
    if (parts.length) return `${base}\n\nUser context:\n${parts.join('\n')}`;
  }
  return base;
}

function parseAIResponse(content: string) {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch {
    // fallback to text
  }
  return { type: 'conversation', summary: content, followUp: [] };
}

function getMockResponse(messages: { role: string; content: string }[]) {
  const lastMessage =
    messages[messages.length - 1]?.content?.toLowerCase() || '';

  if (lastMessage.includes('breakfast') || lastMessage.includes('morning')) {
    return {
      type: 'meal_plan',
      title: 'Energizing Breakfast Ideas',
      summary: 'Start your day with balanced nutrition for sustained energy.',
      meals: [
        {
          name: 'Greek Yogurt Parfait',
          description: 'Layer yogurt, granola, and fresh berries',
          calories: 350,
          prepTime: '5 min',
          tags: ['quick', 'protein'],
        },
        {
          name: 'Avocado Toast',
          description: 'Whole grain bread with smashed avocado and poached egg',
          calories: 420,
          prepTime: '10 min',
          tags: ['filling', 'healthy fats'],
        },
        {
          name: 'Overnight Oats',
          description: 'Oats soaked in almond milk with chia seeds',
          calories: 380,
          prepTime: '5 min prep',
          tags: ['meal-prep', 'fiber'],
        },
      ],
      insights: [
        { label: 'Protein intake', value: '25g avg', trend: 'up' },
        { label: 'Prep time', value: 'Under 10 min', trend: 'neutral' },
      ],
      explanation:
        'These options prioritize protein and fiber to keep you full until lunch while being quick to prepare.',
      followUp: [
        'Show me lunch ideas that pair well',
        'I need something with more protein',
        'Any vegan alternatives?',
      ],
    };
  }

  return {
    type: 'meal_plan',
    title: 'Balanced Daily Meal Plan',
    summary: 'A complete day of nutritious, easy-to-prepare meals.',
    meals: [
      {
        name: 'Mediterranean Bowl',
        description: 'Quinoa, chickpeas, cucumber, feta, and lemon dressing',
        calories: 520,
        prepTime: '15 min',
        tags: ['lunch', 'vegetarian'],
      },
      {
        name: 'Grilled Salmon',
        description: 'With roasted vegetables and brown rice',
        calories: 580,
        prepTime: '25 min',
        tags: ['dinner', 'omega-3'],
      },
      {
        name: 'Green Smoothie',
        description: 'Spinach, banana, almond butter, and oat milk',
        calories: 280,
        prepTime: '5 min',
        tags: ['snack', 'vitamins'],
      },
    ],
    insights: [
      { label: 'Daily calories', value: '1,800', trend: 'neutral' },
      { label: 'Protein', value: '85g', trend: 'up' },
      { label: 'Prep time total', value: '45 min', trend: 'down' },
    ],
    explanation:
      'This plan balances macronutrients across meals, with emphasis on whole foods and lean proteins.',
    followUp: [
      'Adjust for weight loss goal',
      'Show vegetarian alternatives',
      'I have only 30 minutes total',
    ],
  };
}
