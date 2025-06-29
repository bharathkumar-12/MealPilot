import { getAuth, onAuthStateChanged, User } from "firebase/auth";
import { ref } from "vue";

export const useAuth = () => {
	const user = ref<User | null>(null);
	const isLoading = ref(true);

	if (process.client) {
		const auth = getAuth();
		onAuthStateChanged(auth, (newUser) => {
			user.value = newUser;
			isLoading.value = false;
		});
	}

	return {
		user,
		isLoading,
	};
};
