# Navidad para mi Niki

Una experiencia navideña estática, personal y responsive para Nikole Stephanu Arredondo Laura.

## Desarrollo local

No requiere instalación ni compilación. Desde la raíz del proyecto, sirve la carpeta `dist` con cualquier servidor estático, por ejemplo:

```powershell
npx serve dist
```

## Publicación

El flujo de GitHub Actions en `.github/workflows/deploy.yml` despliega `dist/` en GitHub Pages con rutas relativas, por lo que funciona tanto en el dominio de Pages como en una ruta de repositorio.
