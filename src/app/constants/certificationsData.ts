// app/constants/certificationsData.ts

// El título de cada entrada vive en lib/locales (certifications.items[id]).
export interface CertificationItem {
	id: "degree-eng";
	issuer: string;
	date: string;
	credentialUrl?: string;
	skills?: string[];
}

export const CERTIFICATIONS_DATA: CertificationItem[] = [
	{
		id: "degree-eng",
		issuer: "Instituto Tecnológico de Tepic",
		date: "2018",
		skills: ["Software Engineering", "Architecture", "Databases"],
	},
];
