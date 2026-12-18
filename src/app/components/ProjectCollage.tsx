// app/components/ProjectCollage.tsx
"use client";

import { SafeImage } from "@/app/components/SafeImage";
import type { MediaItem } from "@/app/constants/projectsData";
import { useLanguage } from "@/app/context/LanguageContext";

interface ProjectCollageProps {
	images?: MediaItem[];
	title: string;
}

// Componente para Renderizar cada Card con su aspect-ratio correcto
function CollageCard({
	item,
	alt,
	className = "",
}: {
	item: MediaItem;
	alt: string;
	className?: string;
}) {
	const { t } = useLanguage();
	const isMobile = item.type === "mobile";

	return (
		<div
			className={`relative rounded-2xl bg-[#1E1E1E] border border-[#3D3D3D] overflow-hidden shadow-xl hover:border-[#555555] transition-all duration-300 ${
				isMobile ? "aspect-[12/19] max-h-[380px]" : "aspect-[16/10]"
			} ${className}`}
		>
			<SafeImage
				src={item.url}
				alt={alt}
				fallbackText={isMobile ? t.common.mobileView : t.common.desktopView}
			/>
		</div>
	);
}

export function ProjectCollage({ images = [], title }: ProjectCollageProps) {
	const { t } = useLanguage();
	const count = images.length;
	const altFor = (index: number) =>
		`${title} — ${t.common.screenshot} ${index + 1}`;

	// ESTILO 1: 1 sola imagen
	if (count <= 1) {
		return (
			<div className="w-full flex items-center justify-center">
				<div className="w-full max-w-xl">
					{images[0] && (
						<CollageCard item={images[0]} alt={altFor(0)} />
					)}
				</div>
			</div>
		);
	}

	// ESTILO 2: 2 imágenes (Desfase elegante vertical entre columnas)
	if (count === 2) {
		const isSecondMobile = images[1].type === "mobile";
		return (
			<div className="w-full grid grid-cols-12 gap-5 items-end py-4">
				{/* Imagen 1 (Desfasada ligeramente hacia arriba) */}
				<div
					className={`${isSecondMobile ? "col-span-8" : "col-span-7"} -translate-y-3`}
				>
					<CollageCard
						item={images[0]}
						alt={altFor(0)}
					/>
				</div>

				{/* Imagen 2 (Alineada al fondo con desfase opuesto) */}
				<div
					className={`${isSecondMobile ? "col-span-4" : "col-span-5"} translate-y-3`}
				>
					<CollageCard
						item={images[1]}
						alt={altFor(1)}
					/>
				</div>
			</div>
		);
	}

	// ESTILO 3: 3 imágenes (Columna principal + 2 apiladas con escalonado)
	if (count === 3) {
		return (
			<div className="w-full grid grid-cols-12 gap-4 items-center py-2">
				<div className="col-span-7 -translate-y-2">
					<CollageCard
						item={images[0]}
						alt={altFor(0)}
					/>
				</div>
				<div className="col-span-5 flex flex-col gap-4 translate-y-2">
					<CollageCard
						item={images[1]}
						alt={altFor(1)}
					/>
					<CollageCard
						item={images[2]}
						alt={altFor(2)}
					/>
				</div>
			</div>
		);
	}

	// ESTILO 4: 4 imágenes (Grid 2x2 desfasado / Asimétrico)
	return (
		<div className="w-full grid grid-cols-12 gap-4 items-center py-2">
			{/* Columna Izquierda (Baja un poco) */}
			<div className="col-span-6 flex flex-col gap-4 translate-y-2">
				<CollageCard
					item={images[0]}
					alt={altFor(0)}
				/>
				<CollageCard
					item={images[2]}
					alt={altFor(2)}
				/>
			</div>

			{/* Columna Derecha (Sube un poco) */}
			<div className="col-span-6 flex flex-col gap-4 -translate-y-2">
				<CollageCard
					item={images[1]}
					alt={altFor(1)}
				/>
				<CollageCard
					item={images[3]}
					alt={altFor(3)}
				/>
			</div>
		</div>
	);
}
