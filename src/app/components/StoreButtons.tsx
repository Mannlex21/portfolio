"use client";

import { Apple, Play } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
import type { ProjectMedia } from "@/app/constants/projectsData";

const STORES = [
	{ key: "playStore", name: "Google Play", Icon: Play },
	{ key: "appStore", name: "App Store", Icon: Apple },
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

	return STORES.map(({ key, name, Icon }) => {
		const url = stores[key];
		const label = url ? name : `${name} · ${t.projects.comingSoon}`;
		const content = (
			<>
				<Icon className={variant === "icon" ? "w-5 h-5" : "w-4 h-4"} />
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
