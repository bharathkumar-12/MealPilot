import nodemailer from "nodemailer";

export default defineEventHandler(async (event) => {
	const { email, mealPlan } = await readBody(event);

	const transporter = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user: "your-email@gmail.com",
			pass: "your-password",
		},
	});

	try {
		await transporter.sendMail({
			from: "your-email@gmail.com",
			to: email,
			subject: "Your Daily FitMeal Plan",
			text: mealPlan,
		});
		return { success: true };
	} catch (error) {
		return { error: error.message };
	}
});
