// app/constants/contactData.ts

export const CONTACT_DATA = {
	email: "mannlexx21@gmail.com",
	whatsapp: {
		number: "523111263285", // Número en formato internacional sin espacios ni '+'
	},
} as const;

// Helper para generar el link de WhatsApp listo para usarse
export const getWhatsappUrl = (message: string): string =>
	`https://wa.me/${CONTACT_DATA.whatsapp.number}?text=${encodeURIComponent(message)}`;
