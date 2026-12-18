"use client";

import { Apple, Play } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
import type { ProjectMedia } from "@/app/constants/projectsData";

const STORES = [
	{ key: "playStore", name: "Google Play", Icon: Play },
	{ key: "appStore", name: "App Store", Icon: Apple },
] as const;

// Sin URL el botón queda deshabilitado: la app aún no está en esa tienda.
export function StoreButtons({
	stores,
}: {
	stores: NonNullable<ProjectMedia["stores"]>;
}) {
	const { t } = useLanguage();
	const base =
		"inline-flex items-center gap-2 rounded-full border border-[#3D3D3D] px-4 py-2 font-mono text-xs";

	return (
		<div className="flex flex-wrap gap-3">
			{STORES.map(({ key, name, Icon }) => {
				const url = stores[key];
				return url ? (
					<a
						key={key}
						href={url}
						target="_blank"
						rel="noreferrer"
						className={`${base} bg-[#121212] text-white transition-colors hover:bg-white hover:text-black`}
					>
						<Icon className="w-4 h-4" />
						{name}
					</a>
				) : (
					<button
						key={key}
						type="button"
						disabled
						className={`${base} bg-transparent text-[#777777] cursor-not-allowed`}
					>
						<Icon className="w-4 h-4" />
						{name} · {t.projects.comingSoon}
					</button>
				);
			})}
		</div>
	);
}
