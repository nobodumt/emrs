const Appointment = require('../models/appointment');
var ObjectId = require('bson').ObjectId;
var adminId = new ObjectId('6455b94454180c4f048fae5d');

exports.isGuest = (req, res, next)=> {
    if(!req.session.user) {
        return next();
    } else {
        req.flash('error', 'You are logged in already');
        return res.redirect('/users/profile');
    }
};

exports.isLoggedIn = (req, res, next)=> {
    if(req.session.user) {
        return next();
    } else {
        req.flash('error', 'You need to login first');
        return res.redirect('/users/login');
    }
};

exports.isCreator = (req, res, next) =>{
    let id = req.params.id;
    Appointment.findById(id)
    .then(trade=>{
        if(trade) {
            if(trade.creator == req.session.user) {
                return next();
            } else {
                let err = new Error('Unauthorized access for this resource');
                err.status = 401;
                return next(err);
            }
        } else {
            let err = new Error('Cannot find an appointment with id ' + req.params.id);
            err.status = 404;
            return next(err);
        }
    })
    .catch(err=>next(err));
};
// ensures the user account is an administrative account like the receptionist's account for instance
exports.isAdmin = (req, res, next)=> {
    const current = String(req.session.user || '')
    const adminStr = String(adminId)
    if(current && current === adminStr) {
        return next();
    }

    // If request expects JSON (API), return 403 JSON, otherwise redirect with flash
    const acceptsJson = req.get('accept') && req.get('accept').includes('application/json')
    if(acceptsJson || req.path.startsWith('/api')) {
        return res.status(403).json({ error: 'Not authorized' })
    }

    req.flash('error', 'You are not authorized for access');
    return res.redirect('back');
};