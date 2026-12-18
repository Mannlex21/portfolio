"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import type { ProjectMedia } from "@/app/constants/projectsData";

// Logotipos de cada tienda (trazos de Simple Icons).
const STORES = [
	{
		key: "playStore",
		name: "Google Play",
		path: "M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z",
	},
	{
		key: "appStore",
		name: "App Store",
		path: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
	},
] as const;

// Mismo diseño que el botón de GitHub: círculo en la tarjeta, píldora en el modal.
const VARIANTS = {
	icon: {
		base: "w-11 h-11 rounded-full border border-[#3D3D3D] bg-[#1E1E1E]/60 text-[#A6A6A6] flex items-center justify-center transition-all duration-300",
		hover: "hover:bg-white hover:text-black",
	},
	pill: {
		base: "inline-flex items-center gap-2 font-mono text-xs border border-[#3D3D3D] bg-[#121212] text-white px-5 py-2.5 rounded-full transition-all duration-300",
		hover: "hover:bg-white hover:text-black",
	},
};

interface StoreButtonsProps {
	stores: NonNullable<ProjectMedia["stores"]>;
	variant: keyof typeof VARIANTS;
}

// Sin URL el botón queda deshabilitado: la app aún no está en esa tienda.
export function StoreButtons({ stores, variant }: StoreButtonsProps) {
	const { t } = useLanguage();
	const { base, hover } = VARIANTS[variant];

	return STORES.map(({ key, name, path }) => {
		const url = stores[key];
		const label = url ? name : `${name} · ${t.projects.comingSoon}`;
		const content = (
			<>
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					className={`fill-current ${variant === "icon" ? "w-5 h-5" : "w-4 h-4"}`}
				>
					<path d={path} />
				</svg>
				{variant === "pill" && <span className="hidden sm:inline">{label}</span>}
			</>
		);

		return url ? (
			<a
				key={key}
				href={url}
				target="_blank"
				rel="noreferrer"
				title={label}
				aria-label={label}
				className={`${base} ${hover}`}
			>
				{content}
			</a>
		) : (
			<button
				key={key}
				type="button"
				disabled
				title={label}
				aria-label={label}
				className={`${base} opacity-40 cursor-not-allowed`}
			>
				{content}
			</button>
		);
	});
}
