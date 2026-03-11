const express = require('express');
const router = express.Router();
const { 
    getTasks, 
    getTask, 
    createTask, 
    updateTask, 
    deleteTask,
    getTaskStats 
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { taskValidation } = require('../middleware/validation');

// All task routes are protected
router.use(protect);

router.route('/')
    .get(getTasks)
    .post(taskValidation, createTask);

router.get('/stats', getTaskStats);

router.route('/:id')
    .get(getTask)
    .put(taskValidation, updateTask)
    .delete(deleteTask);

module.exports = router;