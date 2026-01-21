# Rick and Morty Character Catalog

## Instrucciones para ejecutar el proyecto

Se ha utilizado pnpm para la gestión de dependencias durante el desarrollo; sin embargo, es posible utilizar npm si se desea. Los comandos para ejecutar el proyecto con pnpm son los siguientes:

```bash
pnpm install # Solo la primera vez para instalar las dependencias
pnpm dev # Levanta el proyecto en modo desarrollo
```

Una vez se ejecuta, la aplicación es visible desde el navegador en la [siguiente ruta](http://localhost:5173).

## Arquitectura

El proyecto tiene una arquitectura similar a cualquier proyecto React, con los archivos base en la raíz de la carpeta src, como _main.tsx_. Se ha realizaro una distibución del código en diferentes carpetas según el ámbito del archivo; la carpeta _assets_ contiene elementos estáticos visuales, como el logo de la aplicación; por otro lado, todos los componentes que poseen parte visual se han situado en la carpeta _component_, mientras que la parte de acceso a datos se ha añadido a _modules/data_.

La tecnología utilizada para compilar el proyecto es Vite, debido a que es de las más utilizadas en la actualidad. Para la gestión de datos y el estado se utiliza zustand, que facilita mucho la operación de datos en aplicaciones web. Para la parte visual, se ha utilizado principalmente tailwindcss y daisyui, un plugin de tailwindcss que ofrece una serie de componentes bastante robustos y facilita la creación de temas sobre tailwindcss.

## Mejoras

Además de mejoras visuales que puedan aparecer tras un mayor uso de la aplicación, hay varios aspectos que deberían mejorarse o incluirse:

- Localicación: Debido a falta de tiempo, la aplicación se ha hecho en inglés, sin un sistema de traducción. Se debería añadir la librería i18-next y reemplazar todo el texto por claves de traducción que se resuelvan al momento.
- Errores en la API: En ocasiones se piden muchos datos seguidos a la API, sobre todo al representar imágenes de otros personajes que coinciden con la localización del personaje seleccionado, lo que provoca un error de "Too Many Requests". Se debería realizar un sistema de control y reintentos antes los errores.
- Tests: También debido a falta de tiempo no se han podido añadir tests sobre los componentes, se deberían añadir tests usando la librería vitest y así cubrir posibles errores que puedan generarse mientras la aplicación está funcionando.
