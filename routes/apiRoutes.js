const express = require('express');
const ctrl = require('../controllers/apiController');
const { isLoggedIn, isAdmin, isCreatorOrAdmin, isAppointmentCreatorOrAdmin } = require('../middlewares/auth');
const router = express.Router();

// Auth
router.post('/auth/signup', ctrl.signup);
router.post('/auth/login', ctrl.login);
router.post('/auth/logout', isLoggedIn, ctrl.logout);
router.get('/users/me', ctrl.me);

router.get('/my/appts', isLoggedIn, ctrl.myAppts);
router.get('/appts', isLoggedIn, isAdmin, ctrl.apptsIndex);
router.get('/appts/:id', ctrl.apptShow);
router.post('/appts', isLoggedIn, ctrl.apptCreate);
router.put('/appts/:id', isLoggedIn, isAppointmentCreatorOrAdmin, ctrl.apptUpdate);
router.delete('/appts/:id', isLoggedIn, isCreatorOrAdmin, ctrl.apptDelete);

router.get('/patients', ctrl.patientsIndex);
router.get('/patients/:id', ctrl.patientShow);

module.exports = router;

