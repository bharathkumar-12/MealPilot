<template>
     <!-- Sticky Navigation Bar -->
  <header class="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-green-100 shadow-sm">
    <nav class="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
      <div class="flex items-center gap-2">
        <img src="/images/meal-illustration.svg" alt="FitMealAI Logo" class="w-8 h-8 rounded-lg" />
        <span class="font-black text-xl text-green-700 tracking-tight font-display">FitMealAI</span>
      </div>
      <ul class="hidden md:flex gap-8 text-base font-medium">
        <li><a href="/features" class="hover:text-green-700 transition">Features</a></li>
        <li><a href="#pricing" class="hover:text-green-700 transition">Pricing</a></li>
        <li><a href="/about" class="hover:text-green-700 transition">About</a></li>
        <li><a href="/contact" class="hover:text-green-700 transition">Contact</a></li>
      </ul>
      <div class="hidden md:flex gap-2">
        <a href="#" class="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2 rounded-xl shadow transition-all">Get Started</a>
      </div>
      <!-- Mobile menu button -->
      <button class="md:hidden p-2 rounded-lg hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-200">
        <svg class="w-6 h-6 text-green-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </nav>
  </header>
  <main class="min-h-screen bg-white text-gray-800 font-sans">
    <NuxtPage />
  </main>
  <!-- Footer -->
  <footer class="bg-green-700 text-white text-center py-8 mt-12">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 gap-4">
      <div class="flex items-center gap-2 justify-center md:justify-start">
        <img src="/images/meal-illustration.svg" alt="FitMealAI Logo" class="w-7 h-7 rounded-lg" />
        <span class="font-bold text-lg">FitMealAI</span>
      </div>
      <ul class="flex gap-6 text-sm font-medium justify-center">
        <li><a href="#features" class="hover:underline">Features</a></li>
        <li><a href="#pricing" class="hover:underline">Pricing</a></li>
        <li><a href="/about" class="hover:underline">About</a></li>
        <li><a href="/contact" class="hover:underline">Contact</a></li>
      </ul>
      <div class="text-xs text-green-100 mt-2 md:mt-0">© 2025 FitMealAI. Eat healthy, effortlessly.<br>Made with ❤️ for your fitness journey in the US, UK, Canada, and beyond.</div>
    </div>
  </footer>
</template>