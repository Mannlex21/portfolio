"use client";

import {
	X,
	CheckCircle2,
	Code2,
	Rocket,
	ArrowUpRight,
	Image as ImageIcon,
} from "lucide-react";
import { ProjectMedia } from "@/app/constants/projectsData";
import { SafeImage } from "@/app/components/SafeImage";
import { Modal } from "@/app/components/Modal";
import { useLanguage } from "@/app/context/LanguageContext";
import type { TranslationSchema } from "@/app/lib/i18n";

export interface ProjectText {
	id: string;
	title: string;
	category: string;
	description: string;
	longDescription?: string;
	responsibilities?: string[];
	challenges?: string;
	tags: string[];
}

export interface FullProject extends ProjectText {
	media?: ProjectMedia;
}

interface ProjectModalProps {
	project: FullProject | null;
	onClose: () => void;
	labels: TranslationSchema["projects"]["modalLabels"];
}

export function ProjectModal({ project, onClose, labels }: ProjectModalProps) {
	const { t } = useLanguage();

	if (!project) return null;

	const images = project.media?.images ?? [];

	return (
		<Modal onClose={onClose} labelledBy="project-modal-title">
			<div className="relative w-full max-w-4xl h-full max-h-[90vh] bg-[#181818] border border-[#3D3D3D] rounded-3xl shadow-2xl flex flex-col overflow-hidden">
				{/* Encabezado Fijo */}
				<div className="flex items-start justify-between gap-4 border-b border-[#3D3D3D] p-6 sm:p-8 shrink-0 bg-[#181818]">
					<div>
						<span className="font-mono text-xs text-[#A6A6A6] uppercase tracking-wider block mb-1">
							{project.category}
						</span>
						<h2
							id="project-modal-title"
							className="font-mono text-2xl sm:text-4xl font-bold text-white">
							{project.title}
						</h2>
					</div>
					<button
						onClick={onClose}
						aria-label={t.common.close}
						className="p-2 rounded-full border border-[#3D3D3D] bg-[#121212] hover:bg-[#3D3D3D] text-[#A6A6A6] hover:text-white transition-colors cursor-pointer shrink-0"
					>
						<X className="w-5 h-5" />
					</button>
				</div>

				{/* Cuerpo Scrolleable */}
				<div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
					{/* Resumen */}
					<div className="space-y-3">
						<h3 className="font-mono text-sm text-[#A6A6A6] uppercase tracking-wide flex items-center gap-2">
							<Rocket className="w-4 h-4 text-white" />{" "}
							{labels.summary}
						</h3>
						<p className="font-sans text-sm sm:text-base text-[#D4D4D4] leading-relaxed">
							{project.longDescription || project.description}
						</p>
					</div>

					{/* Responsabilidades */}
					{project.responsibilities && (
						<div className="space-y-3">
							<h3 className="font-mono text-sm text-[#A6A6A6] uppercase tracking-wide flex items-center gap-2">
								<CheckCircle2 className="w-4 h-4 text-white" />{" "}
								{labels.responsibilities}
							</h3>
							<ul className="space-y-2">
								{project.responsibilities.map((item, idx) => (
									<li
										key={idx}
										className="flex items-start gap-3 text-sm text-[#A6A6A6]"
									>
										<span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
										<span className="leading-relaxed">
											{item}
										</span>
									</li>
								))}
							</ul>
						</div>
					)}

					{/* Desafío Técnico */}
					{project.challenges && (
						<div className="space-y-3 bg-[#121212] p-5 rounded-2xl border border-[#3D3D3D]/60">
							<h3 className="font-mono text-sm text-white flex items-center gap-2">
								<Code2 className="w-4 h-4" />{" "}
								{labels.challenges}
							</h3>
							<p className="font-sans text-xs sm:text-sm text-[#A6A6A6] leading-relaxed">
								{project.challenges}
							</p>
						</div>
					)}

					{/* Tecnologías */}
					<div className="space-y-3 pt-2">
						<h3 className="font-mono text-xs text-[#A6A6A6] uppercase tracking-wide">
							{labels.technologies}
						</h3>
						<div className="flex flex-wrap gap-2">
							{project.tags.map((tag) => (
								<span
									key={tag}
									className="font-mono text-xs text-white bg-[#121212] border border-[#3D3D3D] px-3 py-1 rounded-full"
								>
									{tag}
								</span>
							))}
						</div>
					</div>

					{/* Galería de Imágenes (Al final del scroll, tamaño completo) */}
					{images.length > 0 && (
						<div className="space-y-4 pt-4 border-t border-[#3D3D3D]/60">
							<h3 className="font-mono text-xs text-[#A6A6A6] uppercase tracking-wide flex items-center gap-2">
								<ImageIcon className="w-4 h-4 text-white" />
								{labels.gallery}
							</h3>
							<div className="flex flex-col gap-6">
								{images.map((image, index) => (
									<div
										key={image.url}
										className={`relative w-full rounded-2xl bg-[#121212] border border-[#3D3D3D] overflow-hidden shadow-xl shrink-0 ${
											image.type === "mobile"
												? "aspect-[9/16] max-w-xs mx-auto"
												: "aspect-video"
										}`}
									>
										<SafeImage
											src={image.url}
											alt={`${project.title} — ${t.common.screenshot} ${index + 1}`}
											fallbackText={`${t.common.screenshot} ${index + 1}`}
											fit="contain"
										/>
									</div>
								))}
							</div>
						</div>
					)}
				</div>

				{/* Enlaces / Acciones Fijos */}
				{(project.media?.githubUrl || project.media?.liveUrl) && (
					<div className="flex items-center gap-4 p-6 sm:px-8 border-t border-[#3D3D3D] shrink-0 bg-[#181818]">
						{project.media?.githubUrl && (
							<a
								href={project.media.githubUrl}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-2 font-mono text-xs border border-[#3D3D3D] bg-[#121212] hover:bg-white hover:text-black text-white px-5 py-2.5 rounded-full transition-all duration-300"
							>
								{labels.viewCode}
							</a>
						)}
						{project.media?.liveUrl && (
							<a
								href={project.media.liveUrl}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-2 font-mono text-xs bg-white text-black hover:bg-[#E5E5E5] px-5 py-2.5 rounded-full transition-all duration-300"
							>
								{labels.tryDemo}
								<ArrowUpRight className="w-4 h-4" />
							</a>
						)}
					</div>
				)}
			</div>
		</Modal>
	);
}
