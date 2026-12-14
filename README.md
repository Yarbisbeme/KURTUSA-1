# Kurt USA — Maqueta de Rediseño #1 de 3 (Concepto v2 "Workshop Armor")

> **Vista previa en vivo (Vercel):** [https://kurtusa-1.vercel.app](https://kurtusa-1.vercel.app)  
> **Sitio web original:** [https://www.kurtusa.com/](https://www.kurtusa.com/)  
> **Otras propuestas de la serie:** Maqueta #2 ([kurtusa-2.vercel.app](https://kurtusa-2.vercel.app)) · Maqueta #3 ([kurtusa-3.vercel.app](https://kurtusa-3.vercel.app))

Este repositorio contiene una **maqueta interactiva de rediseño UI/UX** para el sitio web oficial de **Kurt USA** ([https://www.kurtusa.com/](https://www.kurtusa.com/)), fabricante de trajes de mordida Demanet y equipamiento de entrenamiento K9 hechos a mano en San Antonio, TX desde 2003.

**Esta es la maqueta #1 de 3 propuestas de rediseño (`KURTUSA-1`)**, diseñada con el propósito exclusivo de **visualizar y evaluar cómo se vería un rediseño moderno del sitio**. **No es la tienda oficial** ni está conectada a un sistema de pagos real (el *checkout* y los formularios están deshabilitados en modo demostración).

Basada en la dirección visual **"Workshop Armor"**, combina tipografía ancha de alto peso, placas apiladas, costuras dobles (*stitch seams*) y una paleta de alto contraste (`bone`, `carbon`, `olive drab` y `signal orange`).

---

## Características de la maqueta

- **Hero de impacto:** entrada coreografiada de placas apiladas con separación progresiva de capas al hacer scroll en escritorio.
- **Índice de categorías interactivo:** listado numerado con vista previa flotante que sigue el cursor en escritorio.
- **Anatomía del traje (*Layers of protection*):** sección fijada (*pinned*) que ilustra las tres paredes de protección (*Outer shell*, *Impact padding* e *Inner liner*) al ritmo del scroll.
- **Línea de trajes Demanet (*Suit lineup*):** vista dividida *sticky* con transiciones *clip-path* entre los 5 modelos y agregado rápido al carrito.
- **Marquee dinámico:** cinta continua reactiva a la velocidad del scroll.
- **Constructor de kit (*Loadout Builder*):** filtros por disciplina (`All gear`, `PSA DECOY`, `K9 PATROL`, `IGP / IPO`, `PUPPY`) animados con GSAP `Flip`, preselección de equipo inicial, total animado, búsqueda rápida (`⌘K` / `Ctrl+K`) y botón para añadir todo el kit al carrito.
- **Archivo de campo y Custom Shop:** galería horizontal *scroll-snap* de fotos de campo y selector interactivo de colores de carcasa mediante barrido diagonal.
- **Carrito lateral, menú móvil y notificaciones:** drawer funcional con ajuste de cantidades y subtotal, además de *toast* de confirmación *(checkout deshabilitado por tratarse de una maqueta)*.

## Stack técnico

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Animaciones:** GSAP 3 (`ScrollTrigger`, `Flip` y `@gsap/react`) con soporte para `prefers-reduced-motion`
- **Tipografía:** `Archivo` (eje variable `wdth`) y `JetBrains Mono` vía `next/font/google`
- **Despliegue continuo:** Vercel ([https://kurtusa-1.vercel.app](https://kurtusa-1.vercel.app)) enlazado a la rama `main`

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Scripts de verificación y build

```bash
npm run lint
npm run build
npm run start
```

## Notas sobre contenido e imágenes

- Las fotografías de productos y de campo se cargan desde [kurtusa.com](https://www.kurtusa.com/), utilizando marcadores visuales de respaldo (`.ph.missing`) en los elementos que aún no cuentan con fotografía asignada.
- El archivo [`kurtusa_rediseno_v2.html`](./kurtusa_rediseno_v2.html) se conserva en la raíz como referencia original de la maqueta estática.
