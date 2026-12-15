# Cantoral — modelo reutilizable

Sistema de cantoral digital para ministerios de música católica: catálogo de
cantos con acordes transponibles, esquemas por celebración, calendario de
eventos, misal mensual, página de aportaciones y modo offline (PWA).
Hecho por Muse a partir del Cantoral Angeli Christi.

El modelo se entrega **sin repertorio**: cada ministerio carga sus propios
cantos y es responsable de los derechos de las letras que publique.

## Instalación para un nuevo ministerio

1. Clona este repositorio (o usa "Use this template" en GitHub).
2. Edita **`config.js`**: nombre del ministerio, lema, logo, tema
   (litúrgico automático o fijo), enlaces (calendario, misal, Drive),
   WhatsApp del administrador y, si quieres, tu código de GoatCounter.
   Lo que dejes vacío simplemente no aparece.
3. Carga el repertorio en **`lista_canciones.js`** (borra los dos cantos de
   ejemplo) y los esquemas de cada celebración en **`calendario.js`**.
   Los salmos responsoriales van en **`salmo.js`**.
4. Publica con GitHub Pages (Settings → Pages → rama `main`).
5. Los miembros pueden proponer cantos desde `aportar.html`; el
   administrador los revisa y los publica.

## Archivos

| Archivo | Para qué |
|---|---|
| `config.js` | Toda la configuración del ministerio (único archivo a editar) |
| `lista_canciones.js` | Catálogo de cantos con acordes |
| `calendario.js` | Esquemas de cantos por celebración |
| `salmo.js` | Salmos responsoriales |
| `index.html` / `celebraciones.html` / `repertorio.html` / `aportar.html` | Páginas |
| `script.js` / `style.css` / `sw.js` / `manifest.json` | Motor del sistema |

Al publicar cambios, sube la versión de `CACHE_NAME` en `sw.js` para que los
celulares reciban la versión nueva.
