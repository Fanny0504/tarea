const fs = require('fs');
const path = require('path');

/*
  Controlador simple que persiste datos en un archivo JSON local para facilitar pruebas sin BD.
  Para usar MySQL, reemplazar la lógica por consultas usando mysql2 y express-myconnection.
*/

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'tasks.json');

// Asegurar carpeta data
const ensureDataFile = () => {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify([]));
};

const readTasks = () => {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw || '[]');
};

const writeTasks = (tasks) => {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
};

module.exports = {
  option: (req, res) => {
    const registros = readTasks();
    res.render('tasks/option', { registros });
  },

  create: (req, res) => {
    res.render('tasks/create');
  },

  store: (req, res) => {
    const { titulo, descripcion } = req.body;
    const tasks = readTasks();
    const id = tasks.length ? (tasks[tasks.length - 1].id + 1) : 1;
    tasks.push({ id, titulo: titulo || '', descripcion: descripcion || '' });
    writeTasks(tasks);
    res.redirect('/tasks');
  },

  edit: (req, res) => {
    const id = parseInt(req.params.id, 10);
    const tasks = readTasks();
    const registros = tasks.filter(t => t.id === id);
    res.render('tasks/edit', { registros });
  },

  update: (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { titulo, descripcion } = req.body;
    const tasks = readTasks();
    const idx = tasks.findIndex(t => t.id === id);
    if (idx >= 0) {
      tasks[idx].titulo = titulo || tasks[idx].titulo;
      tasks[idx].descripcion = descripcion || tasks[idx].descripcion;
      writeTasks(tasks);
    }
    res.redirect('/tasks');
  },

  destroy: (req, res) => {
    const id = parseInt(req.body.id, 10);
    const tasks = readTasks();
    const filtered = tasks.filter(t => t.id !== id);
    writeTasks(filtered);
    res.redirect('/tasks');
  }
};
