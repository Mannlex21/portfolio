# Portfolio Personal — Manuel Alejandro Murillo Macias

Un portafolio web moderno, de alto rendimiento e interactivo diseñado para presentar proyectos de software, trayectoria profesional y facilitar el contacto directo. Construido con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**.

---

## 🚀 Tecnologías Principales

* **Framework:** [Next.js](https://nextjs.org/) (App Router)
* **Lenguaje:** [TypeScript](https://www.typescript.org/)
* **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
* **Iconos:** [Lucide React](https://lucide.dev/)
* **Internacionalización (i18n):** Soporte bilingüe (Español / Inglés) vía contexto reactivo

---

## ✨ Características Destacadas

* **Diseño Responsive & UI Moderna:** Interfaz accesible y fluida con esquemas oscuros, efectos de interacción hover en escritorio e indicadores directos en dispositivos móviles.
* **Soporte Multilingüe:** Cambio dinámico de idioma entre español e inglés.
* **Sección de Experiencia Interactiva:** Modales descriptivos por puesto de trabajo con interacción diferenciada según la plataforma (móvil/escritorio).
* **Tarjeta de Contacto Directo:** Accesos integrados a correo electrónico y WhatsApp mediante una configuración centralizada de datos.

---

## 📁 Estructura del Proyecto

```text
.
├── src/app/
│   ├── Sections/         # Secciones de la página (Hero, About, Work, Projects...)
│   ├── components/       # Navbar, modales y componentes reutilizables
│   ├── constants/        # Datos estáticos y configuración
│   ├── context/          # Proveedor de idioma (i18n)
│   ├── lib/locales/      # Traducciones (es.json / en.json)
│   ├── globals.css       # Estilos globales y tema de Tailwind
│   ├── layout.tsx        # Layout principal y metadatos
│   ├── opengraph-image.tsx # Imagen de vista previa al compartir
│   └── page.tsx          # Página principal
├── public/               # Imágenes y CV
├── package.json
└── README.md
```

## Pasos para ejecutar en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).
