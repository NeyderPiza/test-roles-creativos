# Test de Roles Creativos 🧠💡⚙️🚀

Aplicación web para identificar el rol creativo predominante de cada persona (Clarificador, Ideador, Desarrollador, Implementador).

## Credenciales de Administrador
- **Contraseña:** `admin2025`

## 🚀 Guía paso a paso para desplegar en Vercel

### PASO 1 – Crea la carpeta del proyecto
1. Abre el Explorador de archivos
2. Ve a `Documentos`
3. Crea una carpeta llamada `test-roles-creativos`
4. Copia todos los archivos de este proyecto dentro de esa carpeta

### PASO 2 – Instala Node.js (si no lo tienes)
1. Ve a [nodejs.org](https://nodejs.org)
2. Descarga la versión **LTS** (la recomendada)
3. Instálala con las opciones predeterminadas
4. Verifica abriendo una terminal y escribiendo: `node --version`

### PASO 3 – Instala las dependencias
1. Abre una terminal / símbolo del sistema
2. Navega a la carpeta del proyecto:
   ```
   cd Documents\test-roles-creativos
   ```
   (En Mac: `cd Documents/test-roles-creativos`)
3. Ejecuta:
   ```
   npm install
   ```
4. Espera a que termine (puede tardar 1-2 minutos)

### PASO 4 – Prueba en local
1. En la misma terminal, ejecuta:
   ```
   npm run dev
   ```
2. Abre tu navegador y ve a: `http://localhost:3000`
3. Deberías ver la página del test funcionando ✅

### PASO 5 – Crea cuenta en GitHub (si no tienes)
1. Ve a [github.com](https://github.com)
2. Crea una cuenta gratuita
3. Crea un nuevo repositorio llamado `test-roles-creativos`
4. Marca como **Público**

### PASO 6 – Sube el proyecto a GitHub
1. En la terminal (en la carpeta del proyecto), ejecuta:
   ```
   git init
   git add .
   git commit -m "primera version"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/test-roles-creativos.git
   git push -u origin main
   ```
   (Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub)

### PASO 7 – Despliega en Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Crea una cuenta gratuita (puedes usar "Continuar con GitHub")
3. Haz clic en **"New Project"** (Nuevo Proyecto)
4. Selecciona tu repositorio `test-roles-creativos`
5. Haz clic en **"Deploy"**
6. Espera ~2 minutos
7. ¡Listo! Vercel te dará una URL como: `https://test-roles-creativos.vercel.app`

## 📁 Estructura del proyecto
```
test-roles-creativos/
├── src/
│   ├── pages/
│   │   ├── _app.js          # Config global de la app
│   │   ├── index.js         # Página de inicio
│   │   ├── test.js          # Test de 37 preguntas
│   │   └── admin.js         # Panel de administración
│   ├── data/
│   │   └── preguntas.js     # Las 37 afirmaciones y roles
│   └── styles/
│       └── globals.css      # Estilos globales
├── package.json
├── next.config.js
├── tailwind.config.js
└── vercel.json
```

## 🔧 Roles y letras
- **A = Clarificador** 🧠 – Analiza y define problemas con profundidad
- **B = Ideador** 💡 – Genera ideas creativas e innovadoras
- **C = Desarrollador** ⚙️ – Refina ideas hasta hacerlas viables
- **D = Implementador** 🚀 – Lleva ideas a la acción

El rol se asigna a quien tenga mayor puntaje (suma de 1-5 por cada pregunta asociada a esa letra).
