// constants/projectsData.ts
import type { StaticImageData } from "next/image";
import coco1 from "../../../public/images/projects/coco/client-1.webp";
import coco2 from "../../../public/images/projects/coco/business-3.webp";
import coco3 from "../../../public/images/projects/coco/driver-1.webp";
import coco4 from "../../../public/images/projects/coco/client-2.webp";
import coco5 from "../../../public/images/projects/coco/client-feature.webp";
import recetario1 from "../../../public/images/projects/recetario-ai/recetario-main.png";
import recetario2 from "../../../public/images/projects/recetario-ai/recetario-mobile.png";
import recetario3 from "../../../public/images/projects/recetario-ai/img4.png";
import finance1 from "../../../public/images/projects/finance/img3.png";
import finance2 from "../../../public/images/projects/finance/img1.png";
import finance3 from "../../../public/images/projects/finance/img2.png";
import finance4 from "../../../public/images/projects/finance/img4.png";
import notes1 from "../../../public/images/projects/notes-ai/img_1.png";
import notes2 from "../../../public/images/projects/notes-ai/img_2.png";
import notes3 from "../../../public/images/projects/notes-ai/img_4.png";
export interface ProjectMedia {
	// La primera es la principal; el collage acomoda el resto solo.
	images: StaticImageData[];
	githubUrl?: string;
	liveUrl?: string;
	// Solo apps móviles; se deja vacío hasta que se publiquen.
	stores?: { playStore?: string; appStore?: string };
}

export const PROJECTS_MEDIA: Record<string, ProjectMedia> = {
	coco: {
		images: [coco1, coco2, coco3, coco4, coco5],
		githubUrl: "https://github.com/Mannlex21/coco-app",
		liveUrl: "https://coco.mannlex21.dev/",
		stores: {},
	},
	"recetario-ai": {
		images: [recetario1, recetario2, recetario3],
		githubUrl: "https://github.com/Mannlex21/recetario-de-papa",
		liveUrl: "https://recipes-ai.mannlex21.dev/",
	},
	"finance-ai": {
		images: [finance1, finance2, finance3, finance4],
		githubUrl: "https://github.com/Mannlex21/agente-finanzas",
		liveUrl: "https://finance-ai.mannlex21.dev/",
	},
	"notes-ai": {
		images: [notes1, notes2, notes3],
		githubUrl: "https://github.com/Mannlex21/ai-notes-app",
		liveUrl: "https://notes-ai.mannlex21.dev/",
	},
};
