# Customization Guide

## Cambiar colores

Abre `assets/css/style.css` y edita las variables dentro de `:root`.

Ejemplo:

```css
:root {
  --color-primary: #164b3d;
  --color-accent: #e76f51;
}
```

## Cambiar tipografías

El theme usa Google Fonts:

- Inter
- Fraunces

Puedes cambiar la URL en el `<head>` de cada HTML y después modificar:

```css
--font-main: "Inter", sans-serif;
--font-display: "Fraunces", serif;
```

## Cambiar imágenes

Las imágenes están en:

```text
assets/images/
```

Reemplaza los SVG por JPG, PNG, WebP o AVIF manteniendo el mismo nombre, o cambia la ruta en el HTML.

## Cambiar logo

Edita este bloque en cada HTML o usa el snippet en `components/navbar.html`:

```html
<span class="logo-mark">S</span>
<span class="logo-text">Solara Theme</span>
```

## Cambiar formularios

Los formularios son demo. Busca:

```html
<form data-demo-form>
```

Puedes conectar el formulario a:

- Formspree
- Netlify Forms
- Brevo
- Mailchimp
- Klaviyo
- un backend propio

## Duplicar secciones

Puedes copiar bloques desde `components/` y pegarlos en cualquier página.
