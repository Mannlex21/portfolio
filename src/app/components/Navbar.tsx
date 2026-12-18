// components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

export default function Navbar() {
	const { language, toggleLanguage, t } = useLanguage();
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const links = [
		{ id: "/", label: t.nav.main },
		{ id: "about", label: t.nav.about },
		{ id: "experience", label: t.nav.work },
		{ id: "projects", label: t.nav.projects },
		{ id: "education", label: t.nav.education },
		{ id: "contact", label: t.nav.contacts },
	];

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 20);

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		if (!isMenuOpen) return;
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setIsMenuOpen(false);
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isMenuOpen]);

	// Función para forzar el scroll aunque ya estemos en el hash o en la sección
	const handleNavClick = (
		e: React.MouseEvent<HTMLAnchorElement>,
		targetId: string,
	) => {
		e.preventDefault();
		setIsMenuOpen(false);

		// Si es la página principal / inicio
		if (targetId === "/") {
			window.scrollTo({ top: 0, behavior: "smooth" });
			window.history.pushState(null, "", "/");
			return;
		}

		// Buscar el elemento por su ID (ej. "about", "experience", "contact")
		const element = document.getElementById(targetId);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
			// Actualiza la URL con el hash sin recargar ni bloquear clics futuros
			window.history.pushState(null, "", `#${targetId}`);
		}
	};

	const renderLinks = (className: string) =>
		links.map(({ id, label }) => (
			<Link
				key={id}
				href={id === "/" ? "/" : `#${id}`}
				onClick={(e) => handleNavClick(e, id)}
				className={className}
			>
				{label}
			</Link>
		));

	return (
		<header
			className={`sticky top-0 z-50 w-full transition-all duration-300 ${
				isScrolled || isMenuOpen
					? "bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#1F1F1F] py-4"
					: "bg-transparent py-8"
			}`}
		>
			<div className="max-w-7xl mx-auto px-6 flex justify-between items-center gap-4">
				<Link
					href="/"
					className="font-mono  tracking-wider uppercase group"
				>
					<span className="text-xs block font-bold text-white group-hover:text-gray-300 transition-colors">
						Manuel Alejandro
					</span>
					<span className="text-[#888888]">Murillo Macias</span>
				</Link>

				<nav className="hidden lg:flex space-x-8 font-mono text-xs text-[#A6A6A6]">
					{renderLinks("hover:text-white transition-colors")}
				</nav>

				<div className="flex items-center gap-3">
					{/* Botón de cambio de idioma minimalista */}
					<button
						onClick={toggleLanguage}
						className="border border-[#2D2D2D] hover:border-[#555555] rounded-full px-3 py-1 text-xs font-mono text-[#888888] hover:text-white transition-all cursor-pointer select-none"
					>
						<span
							className={
								language === "es"
									? "text-white font-semibold"
									: ""
							}
						>
							Es
						</span>
						<span className="text-[#444444] mx-1">/</span>
						<span
							className={
								language === "en"
									? "text-white font-semibold"
									: ""
							}
						>
							En
						</span>
					</button>

					<button
						type="button"
						onClick={() => setIsMenuOpen((open) => !open)}
						aria-expanded={isMenuOpen}
						aria-controls="mobile-menu"
						aria-label={
							isMenuOpen ? t.common.closeMenu : t.common.openMenu
						}
						className="lg:hidden p-2 rounded-full border border-[#2D2D2D] text-[#A6A6A6] hover:text-white cursor-pointer"
					>
						{isMenuOpen ? (
							<X className="w-4 h-4" />
						) : (
							<Menu className="w-4 h-4" />
						)}
					</button>
				</div>
			</div>

			{isMenuOpen && (
				<nav
					id="mobile-menu"
					className="lg:hidden absolute top-full left-0 w-full max-h-[70vh] overflow-y-auto bg-[#0A0A0A] border-b border-[#1F1F1F] px-6 py-2 flex flex-col font-mono text-sm text-[#A6A6A6]"
				>
					{renderLinks("py-3 hover:text-white transition-colors")}
				</nav>
			)}
		</header>
	);
}
