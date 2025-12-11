# Ejercicio Express - CRUD de Tareas

Repositorio generado como solución del ejercicio de Express descrito en las diapositivas `DAW_VI.pdf`.

## Estructura del proyecto
- `app.js` - archivo principal que configura Express y handlebars.
- `src/routes/tasks.js` - rutas relacionadas con tareas.
- `src/controllers/TaskController.js` - lógica de control de tareas. (Aquí usa un archivo JSON local para persistencia simple).
- `src/views/` - vistas en Handlebars (.hbs).
- `data/tasks.json` - archivo que almacena las tareas para pruebas sin base de datos.
- `package.json` - dependencias y scripts.
- `public/` - para archivos estáticos (vacío por defecto).

## Requisitos
- Node.js v14+ (recomendado v16 o v18)
- npm

## Instalación y ejecución local
1. Clonar o descomprimir el proyecto.
2. Abrir una terminal en la carpeta del proyecto.
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Ejecutar en modo desarrollo (recomendado):
   ```bash
   npm run dev
   ```
   o en producción:
   ```bash
   npm start
   ```
5. Abrir `http://localhost:3000` en el navegador.

## Comportamiento y pruebas realizadas (Reporte de funcionamiento)
1. Al abrir `/tasks` se muestra la lista de tareas (vacía inicialmente).
2. Ir a `/tasks/create` permite crear una tarea con título y descripción. Al enviar, redirige a `/tasks` y la nueva tarea aparece en la lista.
3. El botón "Editar" lleva a `/tasks/edit/:id` donde se puede modificar título y descripción. Al enviar, se actualiza el registro y redirige a la lista.
4. El botón "Eliminar" envía un `POST` a `/tasks/delete` y remueve la tarea del archivo `data/tasks.json`.
5. La persistencia en este proyecto de ejemplo usa `data/tasks.json` (fácil de testar). En la diapositiva se menciona el uso de MySQL; para usar MySQL:
   - Instalar `mysql2` y `express-myconnection` (ya están en package.json).
   - Configurar la conexión en `app.js` y reemplazar las funciones de `TaskController` por consultas SQL (SELECT, INSERT, UPDATE, DELETE) hacia la tabla `task` propuesta en las diapositivas:
     ```sql
     CREATE TABLE task(
       id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
       titulo VARCHAR(100),
       descripcion VARCHAR(255)
     );
     ```

## Cómo subir a GitHub y obtener la liga
1. Crear un repositorio en GitHub (por ejemplo `daw-express-crud`).
2. En tu directorio del proyecto, ejecutar:
   ```bash
   git init
   git add .
   git commit -m "Ejercicio Express CRUD - inicial"
   git branch -M main
   git remote add origin https://github.com/tuusuario/daw-express-crud.git
   git push -u origin main
   ```
3. Sustituye `tuusuario` por tu usuario de GitHub. La liga final será:
   `https://github.com/tuusuario/daw-express-crud`

## Notas finales
- Este proyecto está listo para ser adaptado a MySQL o a cualquier otra base de datos.
- Si quieres que yo prepare la versión con MySQL (con conexión y consultas), puedo generarla y entregarte los scripts SQL y la configuración necesaria.

