// app/components/ProjectCollage.tsx
"use client";

import Image, { StaticImageData } from "next/image";
import { useLanguage } from "@/app/context/LanguageContext";
import { CollageNode, GAP, widthCoefficients } from "@/app/lib/collage";

// Alto máximo del área del collage, en px.
const MAX_HEIGHT = 520;

interface ProjectCollageProps {
	images: StaticImageData[];
	layouts: { wide: CollageNode | null; narrow: CollageNode | null };
	title: string;
	onSelect: () => void;
}

export function ProjectCollage({
	images,
	layouts,
	title,
	onSelect,
}: ProjectCollageProps) {
	const { t } = useLanguage();

	// El ancho de cada nodo es `scale` veces el del contenedor más `offset` px,
	// así el mosaico es exacto en cualquier tamaño sin medir con JavaScript.
	const render = (node: CollageNode, scale: number, offset: number) => {
		const width = `calc(${scale * 100}cqw + ${offset}px)`;

		if ("image" in node) {
			return (
				<div
					key={node.image}
					data-tile
					className="relative shrink-0 overflow-hidden rounded-xl border border-[#3D3D3D] bg-[#1E1E1E] shadow-xl transition-colors hover:border-[#777777]"
					style={{ width, aspectRatio: node.ratio }}
				>
					<Image
						src={images[node.image]}
						alt={`${title} — ${t.common.screenshot} ${node.image + 1}`}
						fill
						sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 700px"
						className="object-cover"
					/>
				</div>
			);
		}

		return (
			<div
				key={node.children.map((c) => JSON.stringify(c)).join()}
				className={`flex shrink-0 ${node.dir === "row" ? "flex-row items-start" : "flex-col"}`}
				style={{ width, gap: GAP }}
			>
				{node.children.map((child) => {
					if (node.dir === "col") return render(child, scale, offset);
					const { a, b } = widthCoefficients(child);
					return render(
						child,
						(scale * a) / node.a,
						b + (a * (offset - node.b)) / node.a,
					);
				})}
			</div>
		);
	};

	const variants = [
		{ tree: layouts.narrow, visibility: "sm:hidden" },
		{ tree: layouts.wide, visibility: "hidden sm:block" },
	];

	return (
		<div onClick={onSelect} className="w-full cursor-pointer">
			{variants.map(({ tree, visibility }) => {
				if (!tree) return null;
				const { a, b } = widthCoefficients(tree);
				return (
					<div
						key={visibility}
						data-collage
						className={`mx-auto w-full ${visibility}`}
						style={{
							maxWidth: a * MAX_HEIGHT + b,
							containerType: "inline-size",
						}}
					>
						{render(tree, 1, 0)}
					</div>
				);
			})}
		</div>
	);
}
