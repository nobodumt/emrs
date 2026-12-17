const express = require('express');
const controller = require('../controllers/apptController');
const {isLoggedIn, isCreator, isAdmin, isUpcomingAppointment, isAppointmentCreatorOrAdmin} = require('../middlewares/auth');
const{validateId, validateAppointment} = require('../middlewares/validator');
const router = express.Router();

// GET /appts: send all appointments to the user (previously /trades)
router.get('/', isLoggedIn, isAdmin, controller.index);

// GET /appts/newAppt: send html form for creating new appointment (previously /trades/newTrade)
router.get('/newAppt', isLoggedIn, controller.new);

//POST /appts: create a new appointment (previously /trades)
router.post('/', isLoggedIn, validateAppointment, controller.create);

//GET /appts/:id: send details of appointment identified by id (previously /trades/:id)
router.get('/:id', validateId, controller.show);

// GET /appts/:id/edit: send html form for editing an existing appointment (previously /trades/:id/edit)
router.get('/:id/edit', validateId, isLoggedIn, isAppointmentCreatorOrAdmin, controller.edit);

//PUT /appts/:id: update the appointment identified by id (previously /trades/:id)
router.put('/:id', validateId, isLoggedIn, isAppointmentCreatorOrAdmin, validateAppointment, controller.update);

//DELETE /appts/:id, delete the appointment identified by id (previously /trades/:id)
router.delete('/:id', validateId, isLoggedIn, isCreator, isUpcomingAppointment, controller.delete);

//GET /trades/:id/trade: send info for user to initiate a trade for the item
// router.get('/:id/trade', validateId, isLoggedIn, controller.trading);

module.exports = router;