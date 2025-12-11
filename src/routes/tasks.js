const express = require('express');
const router = express.Router();
const TaskController = require('../controllers/TaskController');

// Mostrar lista de tareas
router.get('/', TaskController.option);

// Vista para crear tarea
router.get('/create', TaskController.create);
router.post('/create', TaskController.store);

// Editar tarea
router.get('/edit/:id', TaskController.edit);
router.post('/edit/:id', TaskController.update);

// Eliminar tarea
router.post('/delete', TaskController.destroy);

module.exports = router;
