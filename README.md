# RutaUrbana - Tienda de Camisetas Estampadas

Una página web moderna y responsiva para una marca de camisetas estampadas con temática urbana.

## 🚀 Características

### Diseño y Estilo

- **Estilo urbano y dinámico** con colores llamativos (negro, blanco, gris con toques de neón verde)
- **Diseño responsivo** que se adapta a dispositivos móviles y desktop
- **Imágenes de alta calidad** de camisetas con estampados inspirados en películas, series, libros y personajes famosos

### Funcionalidades Principales

#### 🏠 Página Principal (Home)

- Banner principal con logo y slogan de RutaUrbana
- Carrusel automático con promociones y nueva colección
- Videojuego integrado en el lateral (solo desktop)
- Botón de chat fijo para atención al cliente

#### 👩 Página Mujeres

- Galería de camisetas para mujer
- Modal detallado con información de producto:
  - Tallas disponibles (S, M, L, XL)
  - Colores disponibles
  - Stock disponible
  - Precio
  - Botón "Añadir al carrito"

#### 👨 Página Hombres

- Galería de camisetas para hombre
- Modal detallado con información de producto:
  - Tallas disponibles (S, M, L, XL, XXL)
  - Colores disponibles
  - Stock disponible
  - Precio
  - Botón "Añadir al carrito"

#### 🛒 Carrito de Compras

- Lista de productos seleccionados
- Información detallada: nombre, talla, color, precio y total
- Opciones de pago: contraentrega o pago bancario
- Formulario de compra con datos del cliente:
  - Nombre completo
  - Teléfono
  - Dirección
  - Método de pago

#### 🎮 Videojuego Integrado

- **Carrito que avanza** en una carretera llena de obstáculos
- **Controles**: Flechas del teclado para moverse, ESPACIO para saltar
- **Puntaje visible** en pantalla
- **Responsive**: Se oculta en dispositivos móviles

#### 💬 Chat de Ventas

- Widget de chat integrado con webhook de n8n
- Botón flotante en la esquina inferior derecha
- Atención al cliente en tiempo real

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos personalizados y animaciones
- **TailwindCSS** - Framework de CSS para diseño responsivo
- **JavaScript (ES6+)** - Funcionalidad interactiva
- **Canvas API** - Videojuego integrado
- **LocalStorage** - Persistencia del carrito de compras
- **n8n Chat Widget** - Sistema de chat de ventas

## 📱 Responsive Design

La página está optimizada para:

- **Desktop** (1200px+): Experiencia completa con videojuego lateral
- **Tablet** (768px - 1199px): Layout adaptado sin videojuego
- **Mobile** (hasta 767px): Navegación móvil optimizada

## 🎨 Paleta de Colores

- **Primario**: Negro (#000000)
- **Secundario**: Gris oscuro (#1a1a1a, #2d2d2d)
- **Acento**: Verde neón (#00ff88)
- **Texto**: Blanco (#ffffff)
- **Fondo**: Gradientes de gris a negro

## 🚀 Instalación y Uso

1. **Clonar o descargar** los archivos del proyecto
2. **Abrir** `index.html` en un navegador web moderno
3. **¡Listo!** La página está lista para usar

### Archivos del Proyecto

```
rutaUrbana/
├── index.html          # Página principal
├── script.js           # Funcionalidad JavaScript
├── README.md           # Documentación
├── ch1.jpg            # Imágenes de productos
├── ch2.jpg
├── cm1.jpg
├── cm2.jpg
├── cm3.jpg
├── cm4.jpg
├── cm5.jpg
└── cm6.jpg
```

## 🎯 Funcionalidades del Videojuego

- **Objetivo**: Evitar obstáculos mientras el carrito avanza
- **Controles**:
  - `↑` o `ESPACIO`: Saltar
  - `←` `→`: Moverse lateralmente
- **Mecánica**: Los obstáculos aparecen aleatoriamente y la velocidad aumenta gradualmente
- **Puntaje**: Se incrementa al pasar obstáculos exitosamente

## 💳 Sistema de Pagos

- **Contraentrega**: Pago al recibir el producto
- **Pago bancario**: Transferencia bancaria
- **Formulario completo** con validación de datos del cliente

## 🔧 Personalización

Para personalizar la tienda:

1. **Productos**: Editar el objeto `products` en `script.js`
2. **Colores**: Modificar las variables CSS en el `<style>` del HTML
3. **Imágenes**: Reemplazar las imágenes en la carpeta del proyecto
4. **Chat**: Actualizar el webhook URL en el script de n8n

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto, contacta a través del chat integrado en la página web.

---

**RutaUrbana** - _Camisetas estampadas que definen tu estilo urbano_ 🚀

