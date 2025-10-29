Manuel Rejón
Frontend Developer | Vue / React / Astro / Strapi
(28/10/2025)

Proyecto local de práctica con integración CMS Headless y buenas prácticas modernas.

Este proyecto tiene como objetivo conectar un frontend hecho con Vue 3 + Vite + Tailwind CSS con un backend local de Strapi 4, para renderizar contenido dinámico a través de dos componentes principales:

Hero.vue → encabezado principal con imagen, título y botón CTA.

ContentAlign.vue → secciones de contenido con imagen y texto alternados.

El enfoque se centró en aplicar buenas prácticas, responsive design, linting (ESLint + Prettier) y control de versiones con Git/GitHub.

-> Backend (Strapi 4):
Se configuró el middleware cors en config/middlewares.js para permitir peticiones desde Vite (localhost:5173).

Se crearon dos tipos de contenido:

heros → título, subtítulo, botón, imagen, alineación.
content-aligns → título, cuerpo, imagen, posición de imagen.

-> Frontend (Vue + Vite + Tailwind)

Tuve que generar manualment los archivos tailwind.config.js y postcss.config.js (por error con npx tailwindcss init -p)


=====ERRORES QUE TUv=======
npm error could not determine executable to run
Incompatibilidad Node/npm con npx en Windows
Se reinstaló dependencias y se crearon manualmente los archivos de configuración.

@tailwind components inválido
Tailwind CSS v4
Se actualizó la sintaxis a @import "tailwindcss";

Cannot find module '@/components/...'
Falta de alias en Vite/TS
Se agregó alias: { '@': path.resolve(__dirname, 'src') } en vite.config.ts y paths en tsconfig.app.json.

HTTP 404 - Not Found
Slug incorrecto (/heros → /heroes)
Se corrigió endpoint en servicios de API.

[object Object] en el body
Strapi devolvía bloques JSON (RichText)
Se implementó un serializador modular strapiRich.ts para convertir bloques en HTML.

=====Cambios importantes=====

primero empece con un
Rich Text (bloques JSON)
Strapi devolvía contenido en formato de bloques (paragraph, heading, list…) y por eso se creo el archivo strapiRich.ts que convertía ese JSON a HTML interpretando etiquetas <p>, <strong>, <em>, <ul>, etc.

despues decidi usar el Long text en lugar de RichText para tener un string plano y use v-html="item.attributes.body".