# Hosting Guide para Hostinger

## Subir por File Manager

1. Entra a Hostinger.
2. Abre el panel de tu hosting.
3. Ve a “File Manager”.
4. Abre la carpeta `public_html`.
5. Sube todos los archivos de `solara-premium-theme`.
6. Asegúrate de que `index.html` quede directamente dentro de `public_html`.

Correcto:

```text
public_html/
├── index.html
├── about.html
├── services.html
├── assets/
└── ...
```

Incorrecto:

```text
public_html/
└── solara-premium-theme/
    └── index.html
```

## Subir por FTP

Puedes usar FileZilla:

- Host: el servidor FTP de Hostinger
- Usuario: tu usuario FTP
- Contraseña: tu contraseña FTP
- Puerto: 21

Sube todo el contenido del proyecto a `public_html`.

## SSL

Activa SSL desde Hostinger para que tu web cargue con `https://`.

## Formularios

Este theme no incluye backend. Para que el formulario envíe mensajes reales debes conectar un servicio externo o backend.
