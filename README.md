# Portafolio web — repositorios públicos de maxiusofmaximus

Sitio estático (un solo `index.html`, sin dependencias ni build) que muestra **todos los repositorios públicos** de
https://github.com/maxiusofmaximus leídos como datos públicos: **nombre, descripción, lenguaje y enlace** a cada repo.

## Contenido

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | El sitio completo: cabecera, buscador en vivo, 63 tarjetas (una por repositorio) y pie con la fuente. |
| `.nojekyll` | Evita que GitHub Pages procese el sitio con Jekyll. |
| `repos.json` | Respuesta cruda de la API pública de GitHub usada como fuente de datos. |
| `repos-lite.json` | Los mismos datos reducidos a nombre, descripción, lenguaje, URL y homepage. |

Datos obtenidos de `https://api.github.com/users/maxiusofmaximus/repos?per_page=100` (63 repositorios públicos).

## Cómo está hecho

- HTML5 + CSS embebido, tema oscuro, rejilla responsive (`auto-fill, minmax(300px,1fr)`).
- Un buscador en JavaScript puro filtra por nombre, descripción o lenguaje y actualiza el contador.
- Sin imágenes, sin CDN, sin fuentes externas: carga instantánea en GitHub Pages.
- Las descripciones y los nombres se escapan con `WebUtility.HtmlEncode` al generar las tarjetas.

## Publicación (pendiente: requiere autenticación de GitHub)

```powershell
# 1. Crear el repositorio y publicar (requiere gh autenticado)
gh repo create portafolio --public --source . --remote origin --push

# 2. Activar GitHub Pages desde la rama principal, carpeta raíz
gh api -X POST repos/{owner}/portafolio/pages -f "source[branch]=main" -f "source[path]=/"
```

La URL queda como `https://{owner}.github.io/portafolio/`.
