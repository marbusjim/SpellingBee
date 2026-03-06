# 🐝 Spelling Bee Kids

A fun spelling game for elementary school kids (Kindergarten through 4th Grade). Built with React + Vite and Tailwind CSS.

---

## ✅ Lo que tenemos / What we have

### Funcionalidades implementadas

- [x] **Listas de palabras por grado** — Kindergarten, 1st Grade, 2nd Grade, 3rd Grade, 4th Grade en archivos CSV
- [x] **`manifest.json`** — descubrimiento dinámico de listas disponibles sin cambiar código
- [x] **Selector de grado** — dropdown para elegir la lista de nivel (grade selector)
- [x] **Selector de palabra específica** — dropdown para elegir una palabra concreta de la lista activa
- [x] **Pronunciación con Web Speech API** — botón "Escuchar" habla la palabra completa en inglés (en-US)
- [x] **Click letra por letra** — cada ficha de letra se puede clickear para escucharla individualmente
- [x] **Traducción al español** — la traducción de cada palabra viene incluida en el CSV
- [x] **Imágenes locales** — 136 imágenes en `src/images/` asociadas automáticamente a su palabra
- [x] **Imagen placeholder** — si no hay imagen local, se genera un placeholder colorido con canvas
- [x] **Contador de puntaje** — ícono de estrella con el score en la esquina superior derecha
- [x] **Botón "Siguiente"** — avanza a una palabra nueva y descuenta la actual de la lista
- [x] **Alerta al completar** — aviso cuando se terminan todas las palabras de la lista
- [x] **Input de deletreo** — campo de texto para que el alumno escriba la respuesta y compruebe si es correcta
- [x] **Retroalimentación visual** — el input muestra verde ✅ (correcto) o rojo ❌ (incorrecto) al verificar
- [x] **Diseño amigable para niños** — Tailwind CSS con paleta de colores vibrante y fichas grandes
- [x] **PWA manifest** — `public/manifest.json` con nombre e íconos de la app
- [x] **Vite + React** — build rápido con Hot Module Replacement
- [x] **GitHub Pages** — scripts `predeploy` y `deploy` en `package.json` + `base` en `vite.config.js`

---

## 🚧 Lo que está pendiente / What's pending

- [ ] **Modo desafío sin letras visibles** — opción para ocultar las fichas de letras durante la práctica
- [ ] **Barra de progreso** — indicador "Palabra X de Y" para saber cuántas quedan
- [ ] **Botón "Reiniciar"** — reiniciar la lista sin recargar la página
- [ ] **Persistencia del puntaje** — guardar el score en `localStorage` entre sesiones
- [ ] **Sonidos de retroalimentación** — efecto de sonido para respuesta correcta/incorrecta
- [ ] **Más imágenes** — muchas palabras (especialmente 3rd y 4th Grade) aún no tienen imagen local
- [ ] **Atajos de teclado** — `Space` para escuchar, `Enter` para siguiente
- [ ] **Accesibilidad (a11y)** — anuncios ARIA para cambios de puntaje y feedback de accesibilidad
- [ ] **Service Worker / PWA completa** — sin service worker, la app no funciona offline
- [ ] **Compilación automática de Tailwind** — actualmente `output.css` se genera manualmente; debería hacerse durante `vite build`

---

## 💡 Sugerencias de mejora / Improvement suggestions

1. **Modo práctica vs. modo examen** — en modo práctica se muestran las letras; en modo examen se ocultan y el alumno debe escribir la palabra desde cero después de escucharla
2. **Progreso persistente por lista** — recordar con `localStorage` qué palabras ya se practicaron para continuar donde se dejó
3. **Estadísticas de errores** — mostrar qué palabras se equivocaron más veces para re-practicarlas
4. **Soporte de audio personalizado** — subir archivos MP3/OGG de pronunciación de maestros reales en lugar de síntesis de voz del navegador
5. **Modo multijugador local** — turnos entre dos estudiantes con puntaje comparativo
6. **Integración con Google Text-to-Speech** — pronunciación más natural que la Web Speech API nativa del browser
7. **Importar CSV propio** — permitir al maestro subir una lista de palabras personalizada desde el navegador
8. **Temas visuales (skins)** — diferentes temas de color para mantener la app visualmente fresca (Halloween, Navidad, etc.)
9. **Internacionalización** — soporte de UI en español para alumnos bilingües

---

## 🚀 Scripts disponibles

```bash
# Desarrollo local
npm start

# Build de producción
npm run build

# Preview del build
npm run preview

# Publicar en GitHub Pages
npm run deploy
```

## 🗂 Estructura del proyecto

```
public/
  files/
    manifest.json         ← lista de CSVs disponibles
    kindergarten.csv
    1st_Grade.csv
    2nd_Grade.csv
    3rd_Grade.csv
    4th_Grade.csv
src/
  images/                 ← imágenes locales de palabras (136 archivos)
  components/ui/
    button.jsx
    card.jsx
  App.jsx                 ← componente principal del juego
  index.jsx
  output.css              ← CSS compilado de Tailwind
tailwind.config.js
vite.config.js
```
