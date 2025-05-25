<template>
<div class="bg-bg min-h-screen text-text font-sans max-w-[1280px] mx-auto">
<section class="overflow-hidden bg-gradient-green-white sm:grid sm:grid-cols-2 mx-auto">
  <div class="p-8 md:p-12 lg:px-16 lg:py-24">
    <div class="mx-auto max-w-xl text-center ltr:sm:text-left rtl:sm:text-right">
      <h2 class="text-2xl font-bold text-text md:text-3xl">
        
        <span class="block">🍽️ Eat Smarter,</span>
        <span class="block text-primary">Live Better</span>
        <span class="block">with FitMealAI</span>
      </h2>

      <p class="hidden text-muted md:mt-4 md:block">
        Take the stress out of daily meal planning. Instantly generate healthy, delicious meal plans tailored to your goals, dietary needs, and what’s in your kitchen.
      </p>

      <div class="mt-4 md:mt-8">
        <a
          href="#"
          class="inline-block rounded-sm bg-primary px-12 py-3 text-sm font-medium text-white transition hover:bg-primary-dark focus:ring-3 focus:ring-accent focus:outline-hidden"
        >
          Get Started Today
        </a>
      </div>
    </div>
  </div>

  <img
    alt=""
    src="/images/hero.png"
    class="h-56 w-full object-cover sm:h-full rotate-180"
  />
</section>

  <!-- Features Section -->
  <section id="features" class="py-16 md:py-24">
    <div class="max-w-5xl mx-auto px-4 md:px-6">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-10 text-text">Why FitMealAI?</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div class="p-7 bg-bg rounded-2xl border border-primary flex flex-col items-center hover:bg-primary-bg transition-all duration-200 group">
          <div class="flex items-center justify-center w-16 h-16 rounded-full bg-primary-light mb-4 group-hover:bg-primary-bg transition">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.4 15a1.65 1.65 0 01-1.4 2.4H6a1.65 1.65 0 01-1.4-2.4l1.4-2.4V7a5 5 0 0110 0v5.6l1.4 2.4z"/></svg>
          </div>
          <h3 class="font-bold text-lg mb-1 text-text">Truly Personalized Meal Plans</h3>
          <p class="text-muted text-sm">Our AI crafts meal plans just for you—based on your goals, dietary needs, allergies, and even what’s in your fridge. No two plans are ever the same.</p>
        </div>
        <div class="p-7 bg-bg rounded-2xl border border-primary flex flex-col items-center hover:bg-primary-bg transition-all duration-200 group">
          <div class="flex items-center justify-center w-16 h-16 rounded-full bg-primary-light mb-4 group-hover:bg-primary-bg transition">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m4 4h-1v-4h-1m-4 4h-1v-4h-1"/></svg>
          </div>
          <h3 class="font-bold text-lg mb-1 text-text">Instant Results</h3>
          <p class="text-muted text-sm">Get a full week’s meal plan in seconds. No more endless searching, scrolling, or decision fatigue—just healthy meals, instantly.</p>
        </div>
        <div class="p-7 bg-bg rounded-2xl border border-primary flex flex-col items-center hover:bg-primary-bg transition-all duration-200 group">
          <div class="flex items-center justify-center w-16 h-16 rounded-full bg-primary-light mb-4 group-hover:bg-primary-bg transition">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h4l3 3"/></svg>
          </div>
          <h3 class="font-bold text-lg mb-1 text-text">Nutritionist-Approved Recipes</h3>
          <p class="text-muted text-sm">Every recipe is balanced, macro-friendly, and reviewed by nutrition experts—so you can eat with confidence and enjoy every bite.</p>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-center mt-10">
        <div class="p-7 bg-bg rounded-2xl border border-primary flex flex-col items-center hover:bg-primary-bg transition-all duration-200 group">
          <div class="flex items-center justify-center w-16 h-16 rounded-full bg-primary-light mb-4 group-hover:bg-primary-bg transition">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          </div>
          <h3 class="font-bold text-lg mb-1 text-text">Flexible & Inclusive</h3>
          <p class="text-muted text-sm">Supports all major diets—vegan, keto, gluten-free, Mediterranean, and more. Update your preferences anytime.</p>
        </div>
        <div class="p-7 bg-bg rounded-2xl border border-primary flex flex-col items-center hover:bg-primary-bg transition-all duration-200 group">
          <div class="flex items-center justify-center w-16 h-16 rounded-full bg-primary-light mb-4 group-hover:bg-primary-bg transition">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7v4a1 1 0 001 1h3m10 0h3a1 1 0 001-1V7m-1 4V7a1 1 0 00-1-1h-3m-4 0H7a1 1 0 00-1 1v4"/></svg>
          </div>
          <h3 class="font-bold text-lg mb-1 text-text">Mobile-First & Effortless</h3>
          <p class="text-muted text-sm">Plan, shop, and cook from any device, anywhere. FitMealAI is designed for busy lives and works beautifully on mobile.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Benefits Section -->
  <section class="py-16 px-4 md:py-24 md:px-6">
    <div class="max-w-3xl mx-auto text-center">
      <h2 class="text-3xl md:text-4xl font-bold mb-6 text-text">Make Healthy Eating Effortless</h2>
      <ul class="text-text text-base space-y-5 text-left inline-block mx-auto w-full max-w-xl">
        <li class="flex items-start gap-3">
          <span class="flex items-center justify-center w-7 h-7 rounded-full bg-primary-light text-primary mt-1">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
          </span>
          <span>Save hours every week on meal planning and grocery shopping with instant, ready-to-use plans and smart shopping lists.</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="flex items-center justify-center w-7 h-7 rounded-full bg-primary-light text-primary mt-1">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 13H5v-2h14v2z"/></svg>
          </span>
          <span>Reduce food waste by using what you already have—FitMealAI tailors plans to your pantry and preferences.</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="flex items-center justify-center w-7 h-7 rounded-full bg-primary-light text-primary mt-1">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3"/></svg>
          </span>
          <span>Hit your health and fitness goals with confidence—every meal is balanced, nutritious, and designed for your needs.</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="flex items-center justify-center w-7 h-7 rounded-full bg-primary-light text-primary mt-1">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 17l4 4 4-4m-4-5v9"/></svg>
          </span>
          <span>Enjoy variety and taste—no more boring, repetitive meals. Discover new recipes and cuisines every week.</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="flex items-center justify-center w-7 h-7 rounded-full bg-primary-light text-primary mt-1">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7v4a1 1 0 001 1h3m10 0h3a1 1 0 001-1V7m-1 4V7a1 1 0 00-1-1h-3m-4 0H7a1 1 0 00-1 1v4"/></svg>
          </span>
          <span>Stay on track, even with a busy lifestyle—FitMealAI works on any device and adapts to your schedule.</span>
        </li>
      </ul>
    </div>
  </section>

  <!-- Testimonials Section -->
  <section class="py-16 px-4 md:py-24 md:px-6">
    <div class="max-w-3xl mx-auto">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-10 text-text">What Our Users Say</h2>
      <div class="space-y-8">
        <div class="bg-bg rounded-xl border border-primary p-6 flex flex-col md:flex-row items-center gap-4 transition-all duration-200">
          <img src="https://randomuser.me/api/portraits/women/44.jpg" class="w-14 h-14 rounded-full mx-auto md:mx-0" alt="User testimonial" />
          <div>
            <p class="text-text text-base">“FitMealAI is a game changer! I finally eat healthy without the stress of planning.”</p>
            <span class="text-xs text-muted">— Priya, London, UK</span>
          </div>
        </div>
        <div class="bg-bg rounded-xl border border-primary p-6 flex flex-col md:flex-row items-center gap-4 transition-all duration-200">
          <img src="https://randomuser.me/api/portraits/men/32.jpg" class="w-14 h-14 rounded-full mx-auto md:mx-0" alt="User testimonial" />
          <div>
            <p class="text-text text-base">“I love how it adapts to my pantry and my goals. The Canadian recipes are spot on!”</p>
            <span class="text-xs text-muted">— Alex, Toronto, Canada</span>
          </div>
        </div>
        <div class="bg-bg rounded-xl border border-primary p-6 flex flex-col md:flex-row items-center gap-4 transition-all duration-200">
          <img src="https://randomuser.me/api/portraits/men/45.jpg" class="w-14 h-14 rounded-full mx-auto md:mx-0" alt="User testimonial" />
          <div>
            <p class="text-text text-base">“As a busy professional, FitMealAI saves me time and keeps me on track.”</p>
            <span class="text-xs text-muted">— Michael, New York, USA</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ Section -->
  <section class="py-16 px-4 md:py-24 md:px-6">
    <div class="max-w-3xl mx-auto">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-10 text-text">Frequently Asked Questions</h2>
      <div class="space-y-4">
        <details class="bg-bg border border-primary rounded-xl p-5 group transition-all duration-200">
          <summary class="font-semibold text-lg text-text cursor-pointer flex items-center justify-between">
            How does FitMealAI personalize my meal plans?
            <span class="ml-2 text-primary">+</span>
          </summary>
          <div class="mt-3 text-muted text-base">
            FitMealAI uses your dietary preferences, health goals, allergies, and even your pantry ingredients to generate unique, balanced meal plans just for you. No two plans are ever the same!
          </div>
        </details>
        <details class="bg-bg border border-primary rounded-xl p-5 group transition-all duration-200">
          <summary class="font-semibold text-lg text-text cursor-pointer flex items-center justify-between">
            Can I use FitMealAI on my phone?
            <span class="ml-2 text-primary">+</span>
          </summary>
          <div class="mt-3 text-muted text-base">
            Absolutely! FitMealAI is fully responsive and works beautifully on any device—mobile, tablet, or desktop.
          </div>
        </details>
        <details class="bg-bg border border-primary rounded-xl p-5 group transition-all duration-200">
          <summary class="font-semibold text-lg text-text cursor-pointer flex items-center justify-between">
            What diets and allergies are supported?
            <span class="ml-2 text-primary">+</span>
          </summary>
          <div class="mt-3 text-muted text-base">
            We support all major diets (vegan, keto, gluten-free, Mediterranean, and more) and can exclude common allergens. You can update your preferences anytime.
          </div>
        </details>
        <details class="bg-bg border border-primary rounded-xl p-5 group transition-all duration-200">
          <summary class="font-semibold text-lg text-text cursor-pointer flex items-center justify-between">
            Can I cancel or change my plan anytime?
            <span class="ml-2 text-primary">+</span>
          </summary>
          <div class="mt-3 text-muted text-base">
            Yes! You can upgrade, downgrade, or cancel your subscription at any time—no questions asked.
          </div>
        </details>
        <details class="bg-bg border border-primary rounded-xl p-5 group transition-all duration-200">
          <summary class="font-semibold text-lg text-text cursor-pointer flex items-center justify-between">
            Is my data private and secure?
            <span class="ml-2 text-primary">+</span>
          </summary>
          <div class="mt-3 text-muted text-base">
            Your privacy is our top priority. We use industry-standard encryption and never share your data with third parties.
          </div>
        </details>
      </div>
    </div>
  </section>

  <!-- Pricing Section -->
  <section id="pricing" class="py-16 px-4 md:py-24 md:px-6">
    <div class="max-w-4xl mx-auto text-center">
      <h2 class="text-3xl md:text-4xl font-bold mb-6 text-text">Simple, Transparent Pricing</h2>
      <div class="flex flex-col md:flex-row justify-center gap-8 mt-8">
        <div class="bg-primary-bg border border-primary-light rounded-2xl p-8 flex-1 flex flex-col items-center justify-between transition-all duration-200 animate-fade-in-up group">
          <h3 class="font-bold text-xl mb-2 text-text">Free Plan</h3>
          <p class="text-text mb-4">Try personalized meal plans at no cost. Perfect for getting started and exploring our core features.</p>
          <span class="block text-3xl font-bold text-primary-dark mb-4">$0</span>
          <ul class="text-muted text-sm mb-6 space-y-2 text-left w-full max-w-xs mx-auto">
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> 3 AI-generated meal plans/month</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Basic dietary preferences</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Email support</li>
          </ul>
          <button class="w-full bg-primary hover:bg-primary-dark focus:ring-4 focus:ring-primary-light text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-200 text-lg font-display animate-fade-in-up group-hover:scale-105 mt-4">Start Free</button>
        </div>
        <div class="bg-bg border border-primary rounded-2xl p-8 flex-1 flex flex-col items-center relative animate-fade-in-up group">
          <span class="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>
          <h3 class="font-bold text-xl mb-2 text-text">Pro Plan</h3>
          <p class="text-text mb-4">Unlock advanced features, unlimited plans, and priority support for your health journey.</p>
          <span class="block text-3xl font-bold text-primary-dark mb-4">$9<span class="text-base font-normal">/month</span></span>
          <ul class="text-muted text-sm mb-6 space-y-2 text-left w-full max-w-xs mx-auto">
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Unlimited meal plans</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Advanced dietary & allergy filters</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Smart shopping lists</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Priority email support</li>
          </ul>
          <button class="w-full bg-primary-dark hover:bg-primary focus:ring-4 focus:ring-primary-light text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-200 text-lg font-display animate-fade-in-up group-hover:scale-105 mt-4">Go Pro</button>
        </div>
      </div>
      <div class="mt-8 flex flex-col md:flex-row justify-center gap-4 animate-fade-in-up">
        <a href="#" class="inline-block text-primary-dark underline text-base hover:text-primary transition font-semibold">Compare Plans</a>
        <a href="/contact" class="inline-block text-primary-dark underline text-base hover:text-primary transition font-semibold">Contact Sales</a>
      </div>
    </div>
  </section>

  <!-- Consistent CTA Section -->
  <section class="py-20 px-4 md:py-28 md:px-6">
    <div class="max-w-2xl mx-auto text-center">
      <h2 class="text-4xl md:text-5xl font-bold text-primary mb-6">Ready to Eat Smarter?</h2>
      <p class="text-text text-lg md:text-xl mb-10">Join thousands of users making healthy eating easy and enjoyable.</p>
      <div class="flex flex-col md:flex-row justify-center gap-4">
        <button class="bg-primary hover:bg-primary-dark focus:ring-4 focus:ring-primary-light text-white font-bold py-4 px-8 rounded-xl border border-primary text-lg font-display animate-fade-in-up md:w-auto w-full group-hover:scale-105">Start Your Free Plan</button>
        <button class="bg-bg border border-primary-dark text-primary-dark hover:bg-primary-bg focus:ring-4 focus:ring-primary-light font-bold py-4 px-8 rounded-xl border text-lg font-display animate-fade-in-up md:w-auto w-full group-hover:scale-105">See a Sample Plan</button>
      </div>
    </div>
  </section>

  
</div>
</template>

<script setup>
import { marked } from 'marked';

const rawPlan = ref('');
const mealPlan = ref('');

async function generatePlan() {
//   const { data } = await useFetch('/api/generateMealPlan', {
//     method: 'POST',
//     body: {
//       diet: diet.value,
//       ingredients: ingredients.value,
//       calories: calories.value,
//     }
//   });
//
//   if (data.value.plan) {
if(true){
    // rawPlan.value = data.value.plan;
    rawPlan.value = {
    "plan": "To create a one-day vegan meal plan with the available ingredients—fruits, vegetables, milk, bun, and dark chocolate—and aiming for approximately 2000 calories, here's a simple plan:\n\n### Breakfast: Smoothie Bowl\n**Ingredients:**\n- 1 banana\n- 1 cup mixed berries (e.g., strawberries, blueberries)\n- 1 cup plant-based milk (e.g., almond or soy milk)\n- 1 tablespoon peanut butter or almond butter\n- Toppings: sliced banana, a few berries, and a square of finely grated dark chocolate\n\n**Instructions:**\n1. In a blender, combine the banana, mixed berries, plant-based milk, and nut butter. Blend until smooth.\n2. Pour the smoothie into a bowl.\n3. Top with sliced banana, a few whole berries, and a sprinkle of grated dark chocolate.\n4. Serve immediately.\n\n### Lunch: Veggie Bun Sandwich with Side Salad\n**Ingredients:**\n- 1 whole-grain bun\n- 1/2 avocado\n- 1 cup mixed vegetables (e.g., lettuce, sliced tomatoes, cucumber, and grated carrot)\n- A handful of arugula or spinach\n- 1 tablespoon hummus (optional)\n- A drizzle of olive oil (if available)\n\n**Instructions:**\n1. Slice the bun in half. Optionally, toast it lightly.\n2. Spread hummus on one half (if using).\n3. Mash the avocado and spread it on the other half of the bun.\n4. Layer with mixed vegetables and arugula/spinach.\n5. Close the sandwich and serve.\n6. Create a side salad with any leftover mixed vegetables, drizzle with a bit of olive oil, and a pinch of salt and pepper if available.\n\n### Dinner: Stir-fried Vegetables with Dark Chocolate Dip for Dessert\n**Ingredients:**\n- 2 cups of assorted vegetables (e.g., bell peppers, broccoli, and snap peas)\n- 1 tablespoon olive oil or sesame oil (if available)\n- Soy sauce, salt, and pepper (optional, if available)\n- 30g dark chocolate (for dessert)\n\n**Instructions:**\n1. Heat oil in a large pan over medium heat.\n2. Add the assorted vegetables, stirring frequently until they are tender and slightly charred (about 5-7 minutes).\n3. Add a splash of soy sauce and season with salt and pepper if available, to taste.\n4. Serve the stir-fried vegetables immediately.\n5. As a dessert, enjoy the dark chocolate on its own or melt it to dip fruit slices from breakfast for a special treat.\n\n### Notes:\n- Adjust portions based on your specific calorie needs.\n- For a more complete diet, consider complementing with other vegan staples like nuts, seeds, legumes, or grains when possible.\n- If calories are lacking, consider adding nuts or seeds to meals for a healthy calorie boost."
}
    mealPlan.value = marked.parse(rawPlan.value.plan); // 👈 Convert Markdown to HTML
  } else {
    mealPlan.value = 'Something went wrong!';
  }
}
</script>

