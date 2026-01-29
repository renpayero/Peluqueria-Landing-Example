# 💇‍♀️ Luxe Hair Studio - Landing Page

Landing page moderna y premium para peluquería con diseño oscuro y dorado, animaciones elegantes y todas las secciones necesarias para convertir visitantes en clientes.

## ✨ Características

### Diseño Premium

- **Tema oscuro elegante** con acentos dorados
- **Animaciones suaves** y efectos hover impactantes
- **Totalmente responsive** para móviles, tablets y desktop
- **Tipografía profesional** con Google Fonts (Playfair Display + Poppins)
- **Gradientes modernos** y efectos glassmorphism
- **Micro-animaciones** que mejoran la experiencia de usuario

### Secciones Incluidas

1. **Hero / Portada**
   - Imagen de fondo con efecto zoom animado
   - Título con animación de entrada por palabras
   - Botones de acción (Reservar + Ver servicios)
   - Indicador de scroll animado

2. **Servicios**
   - 6 tarjetas de servicios con iconos
   - Efecto hover con transformación 3D tilt
   - Card destacada ("Popular")
   - Lista de características por servicio

3. **Precios & Promociones**
   - 3 paquetes (Básico, Premium, Luxury)
   - Card premium destacada y escalada
   - Banner promocional para primera visita
   - Links directos a WhatsApp con mensaje pre-cargado

4. **Galería Antes & Después**
   - 4 imágenes profesionales generadas con IA
   - Efecto overlay con descripción al hover
   - Grid responsive con item destacado grande

5. **Sobre Nosotros**
   - Texto descriptivo con estadísticas animadas
   - Contadores que se animan al scroll
   - Badges de características destacadas
   - Imagen decorativa con efecto

6. **Testimonios de Clientes**
   - 3 reseñas con 5 estrellas
   - Avatares con iniciales
   - Auto-rotación cada 5 segundos
   - Efecto hover con elevación

7. **Ubicación & Horarios**
   - Mapa de Google Maps embebido
   - Información de contacto con iconos
   - Horarios de atención
   - Diseño en dos columnas

8. **Contacto / CTA Final**
   - 4 métodos de contacto (WhatsApp, Instagram, Teléfono, Email)
   - Cards interactivas con colores de marca
   - CTA final grande y llamativo
   - Botón flotante de WhatsApp con tooltip

### Interacciones JavaScript

- ✅ Navbar con efecto glass al scroll
- ✅ Menú hamburguesa responsive
- ✅ Smooth scroll para navegación
- ✅ Contadores animados con IntersectionObserver
- ✅ Scroll reveal para todos los elementos
- ✅ Parallax en hero background
- ✅ Efecto typing en subtítulo
- ✅ Rotación automática de testimonios
- ✅ Tilt effect en service cards
- ✅ Tooltips en botón flotante
- ✅ Lazy loading de imágenes
- ✅ Tracking de eventos (preparado)

## 🎨 Personalización

### Cambiar Colores

Edita las variables CSS en `styles.css`:

```css
:root {
  --primary: #d4af37; /* Color dorado principal */
  --primary-dark: #b8941f; /* Dorado oscuro */
  --secondary: #1a1a2e; /* Azul oscuro */
  --accent: #e94560; /* Rojo acento */
  --dark: #0f0f0f; /* Negro */
}
```

### Cambiar Información de Contacto

Busca y reemplaza en `index.html`:

- **WhatsApp**: `5491234567890` → tu número con código de país
- **Dirección**: `Av. Santa Fe 2345, Palermo` → tu dirección
- **Email**: `info@luxehairstudio.com` → tu email
- **Instagram**: `@luxehairstudio` → tu usuario
- **Teléfono**: `+54 9 11 2345-6789` → tu teléfono

### Cambiar Imágenes

Reemplaza las imágenes en la carpeta `/images`:

- `salon-hero.jpg` - Imagen principal del hero
- `before-after-1.jpg` - Primera transformación
- `before-after-2.jpg` - Segunda transformación
- `before-after-3.jpg` - Tercera transformación

### Modificar Servicios

En `index.html`, edita la sección `.services-grid`:

```html
<div class="service-card">
  <div class="service-icon">
    <i class="fas fa-tu-icono"></i>
  </div>
  <h3>Nombre del Servicio</h3>
  <p>Descripción del servicio</p>
  <div class="service-features">
    <span>Característica 1</span>
    <span>Característica 2</span>
  </div>
</div>
```

### Cambiar Precios

Edita la sección `.pricing-grid` en `index.html`:

```html
<div class="price">
  <span class="currency">$</span>
  <span class="amount">TU_PRECIO</span>
</div>
```

### Actualizar Mapa

Reemplaza el iframe en la sección `.location` con tu ubicación:

1. Ve a [Google Maps](https://maps.google.com)
2. Busca tu dirección
3. Click en "Compartir" → "Insertar un mapa"
4. Copia el código y reemplázalo en el HTML

## 📱 Responsive

El diseño es completamente responsive con breakpoints en:

- **Desktop**: > 968px (diseño completo con todos los efectos)
- **Tablet**: 640px - 968px (grid ajustado, menú hamburguesa)
- **Mobile**: < 640px (diseño en columna única, optimizado táctil)

## 🚀 Deployment

### Opción 1: Hosting Simple

Sube todos los archivos a cualquier hosting:

- Netlify (gratis, arrastrar y soltar)
- Vercel (gratis, integración con Git)
- GitHub Pages (gratis, desde repositorio)

### Opción 2: VPS/Servidor

```bash
# Copia los archivos al servidor
scp -r * usuario@servidor:/var/www/peluqueria

# Configura nginx o apache para servir los archivos
```

### Opción 3: Docker (como en tu VPS Hostinger)

Crea un `Dockerfile`:

```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Construye y ejecuta:

```bash
docker build -t peluqueria-landing .
docker run -d -p 80:80 peluqueria-landing
```

## 📊 SEO & Performance

### Optimizaciones Incluidas

- ✅ Meta tags (title, description)
- ✅ Estructura semántica HTML5
- ✅ Heading hierarchy correcta (H1, H2, H3, H4)
- ✅ IDs únicos en elementos interactivos
- ✅ Alt text en imágenes
- ✅ Lazy loading de imágenes
- ✅ Prefers-reduced-motion para accesibilidad
- ✅ Skip to main content para lectores de pantalla

### Mejoras Recomendadas

- [ ] Comprimir imágenes (usa TinyPNG o ImageOptim)
- [ ] Agregar Google Analytics
- [ ] Implementar Schema.org markup para SEO local
- [ ] Configurar Open Graph para redes sociales
- [ ] Agregar favicon y app icons

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos con variables, grid, flexbox, animaciones
- **JavaScript (Vanilla)** - Sin frameworks, código limpio
- **Google Fonts** - Playfair Display & Poppins
- **Font Awesome 6.5** - Iconos vectoriales
- **Google Maps API** - Mapa embebido

## 📝 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE11 no soportado (usa CSS moderno)

## 🎯 Principios SOLID Aplicados

El código sigue las mejores prácticas:

1. **Separación de responsabilidades**: HTML (estructura), CSS (presentación), JS (comportamiento)
2. **Modularidad**: Funciones JavaScript reutilizables y bien definidas
3. **Mantenibilidad**: Variables CSS para fácil personalización
4. **Extensibilidad**: Fácil agregar nuevas secciones o funcionalidades
5. **Performance**: Lazy loading, IntersectionObserver, animaciones optimizadas

## 📞 Soporte

¿Necesitas ayuda con la personalización?

- Revisa los comentarios en el código
- Todas las secciones están claramente marcadas
- Variables CSS centralizadas en `:root`

## 📄 Licencia

Este proyecto fue creado específicamente para tu peluquería. Puedes modificarlo y usarlo libremente.

---

**Desarrollado con ❤️ usando las mejores prácticas de desarrollo web moderno**

¡Éxito con tu peluquería! 💇‍♀️✨
