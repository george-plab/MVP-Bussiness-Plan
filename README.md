# Business Plan MVP Builder

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

Una aplicación web moderna y elegante construida con React y Vite para crear planes de negocio enfocados en el Mínimo Producto Viable (MVP). Permite a emprendedores y equipos planificar, analizar y exportar sus estrategias de negocio de manera visual e intuitiva.

## 📋 Descripción

**Business Plan MVP Builder** es una herramienta interactiva que simplifica la creación de planes de negocio. La aplicación ofrece una interfaz moderna con efectos glassmorphism, animaciones suaves y un diseño responsive que se adapta a cualquier dispositivo.

### Características Principales

✨ **Fundamentos del Negocio**
- Definición de Misión, Visión y Propuesta de Valor
- Campos de texto amplios para descripciones detalladas

💰 **Gestión Financiera**
- Sistema dinámico de ingresos y gastos
- Añadir/eliminar categorías de forma ilimitada
- Validación automática de entradas numéricas
- Cálculos en tiempo real de totales y beneficios
- Fórmulas transparentes visibles para el usuario

📊 **Estrategia de Marketing**
- Área de texto para describir estrategias
- Presupuesto de marketing integrado en los gastos totales

📤 **Exportación Múltiple**
- **PDF**: Documento profesional con tablas y formato
- **CSV**: Datos estructurados para análisis en Excel/Sheets
- **Markdown**: Formato legible para documentación

🎨 **Diseño Premium**
- Tema oscuro moderno con efectos glassmorphism
- Animaciones y transiciones suaves
- Gradientes vibrantes y colores armoniosos
- Interfaz responsive y accesible

## 🚀 Características Técnicas

- ⚡ **Vite** para desarrollo rápido y HMR (Hot Module Replacement)
- ⚛️ **React 19** con Hooks modernos
- 📄 **jsPDF** para generación de PDFs profesionales
- 🎨 **CSS Vanilla** con variables CSS personalizadas
- 🔢 **Validación en tiempo real** de inputs numéricos
- 💾 **Exportación cliente-side** sin necesidad de backend

## 📦 Requisitos

Antes de instalar la aplicación, asegúrate de tener instalado:

- **Node.js**: versión 18.x o superior
- **npm**: versión 9.x o superior (incluido con Node.js)

### Verificar instalación

```bash
node --version
npm --version
```

Si no tienes Node.js instalado, descárgalo desde [nodejs.org](https://nodejs.org/).

## 🛠️ Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/bussinesplan.git
cd bussinesplan
```

### 2. Instalar dependencias

```bash
npm install
```

Esto instalará todas las dependencias necesarias:

**Dependencias de producción:**
- `react` (^19.2.0)
- `react-dom` (^19.2.0)
- `jspdf` (^3.0.4)
- `jspdf-autotable` (^5.0.2)

**Dependencias de desarrollo:**
- `vite` (^7.2.4)
- `@vitejs/plugin-react` (^5.1.1)
- `eslint` y plugins relacionados

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173/`

## 📖 Uso

### Modo Desarrollo

Para iniciar el servidor de desarrollo con hot-reload:

```bash
npm run dev
```

### Construcción para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `/dist`.

### Vista Previa de Producción

Para previsualizar la build de producción localmente:

```bash
npm run preview
```

### Linting

Para verificar el código con ESLint:

```bash
npm run lint
```

## 🎯 Cómo Usar la Aplicación

1. **Fundamentos del Negocio**
   - Completa los campos de Misión, Visión y Propuesta de Valor
   - Estos campos aceptan texto largo y multilínea

2. **Ingresos**
   - Haz clic en "+ Añadir Ingreso" para crear nuevas categorías
   - Introduce la categoría (ej: "Ventas de producto") y la cantidad
   - Elimina categorías con el botón "Eliminar"
   - El total se calcula automáticamente

3. **Gastos**
   - Similar a ingresos, añade categorías de gastos
   - Introduce costos de desarrollo, hosting, etc.
   - El total incluye gastos operativos y marketing

4. **Estrategia de Marketing**
   - Describe tu estrategia de marketing
   - Define el presupuesto asignado

5. **Resumen Financiero**
   - Visualiza totales de ingresos y gastos
   - El beneficio/pérdida se calcula automáticamente
   - La fórmula transparente muestra el cálculo

6. **Exportar**
   - Elige el formato deseado: PDF, CSV o Markdown
   - El archivo se descargará automáticamente

## 📁 Estructura del Proyecto

```
bussinesplan/
├── public/              # Archivos estáticos
├── src/
│   ├── App.jsx         # Componente principal
│   ├── index.css       # Estilos globales y design system
│   └── main.jsx        # Punto de entrada
├── .gitignore          # Archivos ignorados por Git
├── eslint.config.js    # Configuración de ESLint
├── index.html          # HTML principal
├── package.json        # Dependencias y scripts
├── README.md           # Este archivo
└── vite.config.js      # Configuración de Vite
```

## 🎨 Personalización

### Variables CSS

El archivo `src/index.css` contiene todas las variables CSS del design system:

```css
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--accent-blue: #4facfe;
--success-green: #43e97b;
--error-red: #f5576c;
```

Puedes modificar estas variables para cambiar el tema de la aplicación.

### Colores

Los colores principales están definidos en variables CSS y pueden ser ajustados según tus preferencias de marca.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si deseas mejorar esta aplicación:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🐛 Reportar Problemas

Si encuentras algún bug o tienes sugerencias, por favor abre un [issue](https://github.com/tu-usuario/bussinesplan/issues) en GitHub.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

### MIT License

```
MIT License

Copyright (c) 2026 Business Plan MVP Builder

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👨‍💻 Autor

Creado con ❤️ Por Víctor Plasin usando React + Vite con la ayuda de ChatGPT y antigravity AI.

## 🙏 Agradecimientos

- [React](https://react.dev/) - Biblioteca de UI
- [Vite](https://vitejs.dev/) - Build tool y dev server
- [jsPDF](https://github.com/parallax/jsPDF) - Generación de PDFs
- [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) - Tablas para jsPDF

---

**¿Te gusta este proyecto?** Dale una ⭐ en GitHub y compártelo con otros emprendedores.
