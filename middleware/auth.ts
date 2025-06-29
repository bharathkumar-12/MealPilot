import { getAuth } from "firebase/auth";

export default defineNuxtRouteMiddleware((to) => {
	if (process.server) return; // don't run on server-side

	const auth = getAuth();
	const publicPages = ["/login"];
	const requiresAuth = !publicPages.includes(to.path);

	if (requiresAuth && !auth.currentUser) {
		// Save the location we were trying to access
		if (to.fullPath !== "/login") {
			return navigateTo(`/login?redirect=${to.fullPath}`);
		}
		return navigateTo("/login");
	}

	if (!requiresAuth && auth.currentUser) {
		return navigateTo("/");
	}
});
