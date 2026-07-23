const express = require('express');
const {
    renderUsersPage,
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
} = require('../controllers/userController');

const router = express.Router();

router.get('/users', renderUsersPage);

router.route('/api/users')
    .get(getAllUsers)
    .post(createUser);

router.route('/api/users/:id')
    .get(getUserById)
    .patch(updateUser)
    .delete(deleteUser);

module.exports = router;
