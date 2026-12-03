# Tello Ortiz Estudio Jurídico — Sitio web

Sitio web corporativo de **Tello Ortiz Estudio Jurídico**, estudio de abogados en Lima especializado en derecho penal, civil, laboral y registral. Su objetivo es dar visibilidad al estudio, posicionarlo en buscadores y convertir visitas en consultas a través de WhatsApp y del formulario de contacto.

🔗 **Demo:** [tello-ortiz-web.vercel.app](https://tello-ortiz-web.vercel.app)

---

## ✨ Funcionalidades

- **Landing page** con hero, barra de confianza, especialidades, proceso de atención, sección "Nosotros" y preguntas frecuentes.
- **Páginas de especialidades** generadas dinámicamente a partir de una única fuente de datos (`/especialidades/[slug]`).
- **Botón flotante de WhatsApp** con mensaje predefinido para agendar consultas.
- **Páginas legales**: términos y condiciones, política de privacidad, política de cookies y **Libro de Reclamaciones**, este último exigido por la normativa peruana.
- **Diseño responsive**, pensado primero para móvil, porque el tráfico de Google Ads y TikTok llega sobre todo desde el celular.

## 🔍 SEO técnico

- Datos estructurados **JSON-LD (Schema.org `LegalService`)**: nombre, horarios, contacto, áreas de práctica y redes sociales.
- Metaetiquetas **Open Graph** para previsualizaciones en WhatsApp, Facebook y otras redes.
- **URL canónica** por página y soporte de `noindex` para páginas que no deben indexarse.
- **Sitemap XML** automático con `@astrojs/sitemap`.
- HTML estático generado en build: carga rápida y sin JavaScript innecesario en el cliente.
- Idioma configurado como `es-PE`.

## 🛠️ Stack tecnológico

| Categoría | Tecnología |
|---|---|
| Framework | [Astro](https://astro.build) 7 |
| Lenguaje | TypeScript |
| Estilos | CSS global |
| Iconos | simple-icons |
| SEO | @astrojs/sitemap, JSON-LD, Open Graph |
| Despliegue | Vercel |

## 📁 Estructura del proyecto

```text
src/
├── assets/          # Imágenes y logo optimizados por Astro
├── components/
│   ├── home/        # Secciones de la landing (Hero, FAQ, Especialidades, etc.)
│   ├── Header.astro
│   ├── Footer.astro
│   ├── ContactSection.astro
│   └── WhatsAppButton.astro
├── data/
│   ├── site.ts               # Datos centrales del estudio (contacto, horarios, redes, navegación)
│   └── specialty-details.ts  # Contenido de cada especialidad
├── layouts/
│   ├── BaseLayout.astro      # <head>, SEO, JSON-LD y estructura base
│   ├── PageLayout.astro
│   └── LegalLayout.astro     # Plantilla para páginas legales
├── pages/           # Enrutamiento basado en archivos
│   ├── index.astro
│   ├── nosotros.astro
│   ├── contacto.astro
│   ├── especialidades/       # index + [slug] dinámico
│   ├── blog/
│   └── (páginas legales)
└── styles/global.css
```

Todo el contenido editable (teléfonos, horarios, redes, especialidades) está centralizado en `src/data/`, así que se actualiza sin tocar componentes.

## 🚀 Instalación y uso

**Requisitos:** Node.js ≥ 22.12

```bash
git clone https://github.com/F4bris/tello-ortiz-web.git
cd tello-ortiz-web
npm install
npm run dev        # Servidor local en http://localhost:4321
```

| Comando | Acción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera el sitio estático en `./dist/` |
| `npm run preview` | Previsualiza el build de producción |

## ⚙️ Configuración

Antes de pasar a producción, actualiza el dominio en `astro.config.mjs`:

```js
site: 'https://www.telloortiz.pe',
```

Las URLs canónicas, las imágenes Open Graph y el sitemap se generan a partir de este valor.

## 👤 Autor

**Fabrizio Tello Palacios** — Desarrollo y diseño
[GitHub](https://github.com/F4bris) · [LinkedIn]([https://linkedin.com/in/fabrizio-tellopalacios-478628384/](https://www.linkedin.com/in/fabrizio-tello-palacios-478628384/))
