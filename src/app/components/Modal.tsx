"use client";

import { useLayoutEffect, useRef } from "react";

interface ModalProps {
	onClose: () => void;
	labelledBy: string;
	children: React.ReactNode;
}

// <dialog> nativo: aporta Escape, foco atrapado y restaurado, y capa superior.
export function Modal({ onClose, labelledBy, children }: ModalProps) {
	const ref = useRef<HTMLDialogElement>(null);

	// Layout effect: close() debe correr antes de que el nodo salga del DOM
	// para que el navegador devuelva el foco al elemento que abrió el modal.
	useLayoutEffect(() => {
		const dialog = ref.current;
		dialog?.showModal();
		document.body.style.overflow = "hidden";
		return () => {
			dialog?.close();
			document.body.style.overflow = "";
		};
	}, []);

	return (
		<dialog
			ref={ref}
			aria-labelledby={labelledBy}
			// El evento close llega en diferido: ignorarlo si ya se reabrió.
			onClose={(e) => {
				if (!e.currentTarget.open) onClose();
			}}
			onClick={(e) => {
				if (e.target === e.currentTarget) onClose();
			}}
			className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none open:flex items-center justify-center p-4 sm:p-6 bg-transparent text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
		>
			{children}
		</dialog>
	);
}
