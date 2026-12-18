// context/LanguageContext.tsx
"use client";

import React, {
	createContext,
	useContext,
	useEffect,
	useSyncExternalStore,
} from "react";
import { Language, fontTranslations, TranslationSchema } from "@/app/lib/i18n";

interface LanguageContextType {
	language: Language;
	toggleLanguage: () => void;
	t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
	undefined,
);

const STORAGE_KEY = "language";
const listeners = new Set<() => void>();
let current: Language | undefined;

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}

function getSnapshot(): Language {
	if (!current) {
		current = "es";
		try {
			if (localStorage.getItem(STORAGE_KEY) === "en") current = "en";
		} catch {
			// Almacenamiento bloqueado: se usa el idioma por defecto.
		}
	}
	return current;
}

const getServerSnapshot = (): Language => "es";

function toggleLanguage() {
	current = getSnapshot() === "es" ? "en" : "es";
	try {
		localStorage.setItem(STORAGE_KEY, current);
	} catch {
		// Sin almacenamiento el cambio solo dura esta visita.
	}
	listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
	const language = useSyncExternalStore(
		subscribe,
		getSnapshot,
		getServerSnapshot,
	);

	useEffect(() => {
		document.documentElement.lang = language;
	}, [language]);

	const t = fontTranslations[language];

	return (
		<LanguageContext.Provider value={{ language, toggleLanguage, t }}>
			{children}
		</LanguageContext.Provider>
	);
}

export function useLanguage() {
	const context = useContext(LanguageContext);
	if (!context) {
		throw new Error(
			"useLanguage debe usarse dentro de un LanguageProvider",
		);
	}
	return context;
}
