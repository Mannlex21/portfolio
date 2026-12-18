// constants/projectsData.ts
export interface MediaItem {
	url: string;
	type: "desktop" | "mobile";
}

export interface ProjectMedia {
	images: MediaItem[];
	githubUrl?: string;
	liveUrl?: string;
}

export const PROJECTS_MEDIA: Record<string, ProjectMedia> = {
	"recetario-ai": {
		images: [
			{ url: "/images/projects/recetario-ai/recetario-main.png", type: "desktop" },
			{ url: "/images/projects/recetario-ai/recetario-mobile.png", type: "mobile" },
			{ url: "/images/projects/recetario-ai/img4.png", type: "desktop" },
		],
		githubUrl: "https://github.com/Mannlex21/recetario-de-papa",
		liveUrl: "https://recipes-ai.mannlex21.dev/",
	},
	"finance-ai": {
		images: [
			{ url: "/images/projects/finance/img1.png", type: "mobile" },
			{ url: "/images/projects/finance/img2.png", type: "desktop" },
			{ url: "/images/projects/finance/img3.png", type: "desktop" },
			{ url: "/images/projects/finance/img4.png", type: "desktop" },
		],
		githubUrl: "https://github.com/Mannlex21/agente-finanzas",
		liveUrl: "https://finance-ai.mannlex21.dev/",
	},
	"notes-ai": {
		images: [
			{ url: "/images/projects/notes-ai/img_1.png", type: "desktop" },
			{ url: "/images/projects/notes-ai/img_2.png", type: "desktop" },
			{ url: "/images/projects/notes-ai/img_4.png", type: "mobile" },
		],
		githubUrl: "https://github.com/Mannlex21/ai-notes-app",
		liveUrl: "https://notes-ai.mannlex21.dev/",
	},
};
