# 🎨 GUÍA RÁPIDA DE PERSONALIZACIÓN

## ⏱️ Cambios en 5 Minutos

### 1. Información de Contacto (index.html)

#### WhatsApp

Busca `5491234567890` y reemplázalo por tu número con código de país.
Ejemplo: `5491155667788` para Argentina

#### Dirección

Busca `Av. Santa Fe 2345, Palermo` y cámbialo por tu dirección real.

#### Email

Busca `info@luxehairstudio.com` y cámbialo por tu email.

#### Instagram

Busca `@luxehairstudio` y cámbialo por tu usuario real.

### 2. Nombre de la Peluquería

Busca y reemplaza `Luxe Hair Studio` por el nombre de tu peluquería:

- En el `<title>`
- En el logo (`.logo`)
- En todo el contenido

### 3. Frase del Hero

Edita esta frase en la sección hero:

```html
<h1 class="hero-title">
  <span class="animate-text">Tu Palabra 1</span>
  <span class="animate-text delay-1">Tu Palabra 2,</span>
  <span class="animate-text delay-2">Tu Palabra 3</span>
</h1>
```

### 4. Precios

Busca `.pricing-card` y cambia:

```html
<span class="amount">8.000</span>
<!-- Tu precio aquí -->
```

Tres paquetes para modificar: Básico, Premium, Luxury

---

## 🎨 Cambios de Diseño (styles.css)

### Cambiar Color Dorado

```css
:root {
  --primary: #TU_COLOR_AQUI; /* Ejemplo: #FF6B6B para rojo */
}
```

### Cambiar Fondo Oscuro

```css
:root {
  --dark: #TU_COLOR_OSCURO; /* Ejemplo: #1a1a2e */
}
```

### Cambiar Fuentes

```css
:root {
  --font-heading: "TuFuenteTitulos", serif;
  --font-body: "TuFuenteTexto", sans-serif;
}
```

No olvides agregar el link de Google Fonts en el `<head>` del HTML.

---

## 🖼️ Cambiar Imágenes

### Hero Principal

Reemplaza: `images/salon-hero.jpg`

- Dimensión recomendada: 1920x1080px
- Formato: JPG o PNG
- Debe mostrar tu salón o un estilista trabajando

### Galería Antes/Después (3 imágenes)

Reemplaza:

- `images/before-after-1.jpg`
- `images/before-after-2.jpg`
- `images/before-after-3.jpg`

**Importante**: Mantén los mismos nombres de archivo o actualiza las referencias en el HTML.

---

## 🗺️ Cambiar el Mapa

1. Ve a [Google Maps](https://www.google.com/maps)
2. Busca tu dirección
3. Click en **Compartir** → **Insertar un mapa**
4. Copia el código `<iframe>`
5. Reemplázalo en la sección `.map-container` del HTML

---

## 📝 Cambiar Servicios

Para agregar, quitar o modificar servicios, edita las cards en `.services-grid`:

```html
<div class="service-card">
  <div class="service-icon">
    <i class="fas fa-cut"></i>
    <!-- Cambia el icono -->
  </div>
  <h3>Nombre del Servicio</h3>
  <p>Descripción del servicio</p>
  <div class="service-features">
    <span>Feature 1</span>
    <span>Feature 2</span>
    <span>Feature 3</span>
  </div>
</div>
```

### Iconos de Font Awesome

Visita [Font Awesome](https://fontawesome.com/icons) para buscar iconos.
Ejemplos útiles:

- `fa-cut` - Tijeras
- `fa-palette` - Paleta de colores
- `fa-magic` - Varita mágica
- `fa-spa` - Spa
- `fa-sparkles` - Brillos
- `fa-crown` - Corona

---

## 💬 Cambiar Testimonios

Edita la sección `.testimonials-slider`:

```html
<div class="testimonial-card">
  <div class="stars">
    <i class="fas fa-star"></i>
    <i class="fas fa-star"></i>
    <i class="fas fa-star"></i>
    <i class="fas fa-star"></i>
    <i class="fas fa-star"></i>
  </div>
  <p class="testimonial-text">"Tu testimonial aquí"</p>
  <div class="testimonial-author">
    <div class="author-avatar">M</div>
    <!-- Inicial -->
    <div class="author-info">
      <h4>Nombre del Cliente</h4>
      <p>Descripción breve</p>
    </div>
  </div>
</div>
```

---

## 🎁 Cambiar Promoción

Edita el `.promo-banner`:

```html
<h4>¡Tu Título de Promo!</h4>
<p>Descripción de la promoción</p>
```

---

## ⏰ Cambiar Horarios

Busca la sección `.info-block` con el icono de reloj:

```html
<p>
  Lunes a Viernes: 9:00 - 20:00<br />
  Sábados: 9:00 - 18:00<br />
  Domingos: Cerrado
</p>
```

---

## 📱 Redes Sociales en Footer

Edita los links en `.social-links`:

```html
<a href="https://instagram.com/TU_USUARIO" target="_blank">
  <i class="fab fa-instagram"></i>
</a>
<a href="https://facebook.com/TU_PAGINA" target="_blank">
  <i class="fab fa-facebook"></i>
</a>
<!-- Agrega más redes si lo necesitas -->
```

---

## 🚀 Publicar tu Sitio

### Opción 1: Netlify (La más fácil)

1. Ve a [netlify.com](https://netlify.com)
2. Arrastra la carpeta completa
3. ¡Listo! Te da una URL gratis

### Opción 2: GitHub Pages

1. Sube los archivos a un repositorio de GitHub
2. Activa GitHub Pages en Settings
3. Tu sitio estará en `tuusuario.github.io/nombre-repo`

### Opción 3: Tu Propio Hosting

Sube todos los archivos vía FTP a tu hosting.

---

## ✅ Checklist Final

Antes de publicar, verifica:

- [ ] Cambiaste TODOS los números de WhatsApp
- [ ] Actualizaste la dirección y el mapa
- [ ] Cambiaste el nombre de la peluquería
- [ ] Actualizaste los precios
- [ ] Subiste tus propias fotos
- [ ] Verificaste los horarios
- [ ] Actualizaste las redes sociales
- [ ] Probaste el sitio en móvil
- [ ] Todos los links funcionan
- [ ] El formulario de contacto (si lo agregaste) funciona

---

## 🆘 Problemas Comunes

### Las imágenes no se ven

- Verifica que las imágenes estén en la carpeta `images/`
- Revisa que los nombres coincidan exactamente

### El mapa no carga

- Asegúrate de que el iframe de Google Maps esté completo
- No olvides las comillas en los atributos

### Animaciones no funcionan

- Verifica que `script.js` esté linkeado correctamente
- Abre la consola del navegador (F12) para ver errores

### Diseño se ve mal en móvil

- No modifiques los media queries del CSS
- Prueba en Chrome DevTools (F12 → Toggle device toolbar)

---

**¿Necesitas más ayuda?** Todos los archivos tienen comentarios que explican cada sección.

¡Buena suerte con tu peluquería! 💇‍♀️✨
