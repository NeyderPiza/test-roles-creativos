# Test de Roles Creativos 🧠💡⚙️🚀

Aplicación web para identificar el rol creativo predominante de cada persona (Clarificador, Ideador, Desarrollador, Implementador).

## Credenciales de Administrador
- **Contraseña:** `admin2025`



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
