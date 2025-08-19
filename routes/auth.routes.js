const express = require('express');
const router = express.Router();
const authController = require('../controller/auth.controller');

router.get('/signup',authController.singup_get);
router.post('/signup',authController.singup_post);
router.get('/login',authController.login_get)
router.post('/login',authController.login_post);

module.exports = router;