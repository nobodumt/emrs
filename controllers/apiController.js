const User = require('../models/user');
const Appointment = require('../models/appointment');
const Patient = require('../models/patient');
const mongoose = require('mongoose');

const findAppointments = (filter = {}) => Appointment.find(filter).lean();

exports.signup = (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    
    if(!firstName || !lastName || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    let user = new User({ firstName, lastName, email: email.toLowerCase(), password });
    user.save()
    .then(u => {
        req.session.user = u._id;
        req.session.name = u.firstName;
        res.status(201).json({ message: 'Account created successfully', user: { _id: u._id, firstName: u.firstName, lastName: u.lastName, email: u.email } });
    })
    .catch(err => {
        if(err.name === 'ValidationError') {
            return res.status(400).json({ error: err.message });
        }
        if(err.code === 11000) {
            return res.status(400).json({ error: 'Email address has already been used' });
        }
        res.status(500).json({ error: err.message });
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;
    
    if(!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    User.findOne({ email: email.toLowerCase() })
    .then(user => {
        if(!user) {
            return res.status(401).json({ error: 'Wrong email address' });
        }
        return user.comparePassword(password)
        .then(result => {
            if(!result) {
                return res.status(401).json({ error: 'Wrong password' });
            }
            req.session.user = user._id;
            req.session.name = user.firstName;
            res.json({ message: 'Logged in successfully', user: { _id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email } });
        })
        .catch(err => {
            console.error('Password comparison error:', err);
            res.status(500).json({ error: 'An error occurred during login' });
        });
    })
    .catch(err => {
        console.error('Login error:', err);
        res.status(500).json({ error: 'An error occurred during login' });
    });
};

exports.logout = (req, res, next) => {
    req.session.destroy(err => {
        if(err) return next(err);
        res.clearCookie('connect.sid');
        res.json({ message: 'Logged out successfully' });
    });
};

exports.me = (req, res) => {
    if(!req.session.user) {
        return res.status(401).json({ error: 'Not authenticated' });
    }
    User.findById(req.session.user).select('-password')
    .then(user => res.json(user))
    .catch(err => res.status(500).json({ error: err.message }));
};

exports.apptsIndex = (req, res) => {
    findAppointments()
    .then(appointments => res.json(appointments))
    .catch(err => res.status(500).json({ error: err.message }));
};

exports.myAppts = (req, res) => {
    const creatorId = new mongoose.Types.ObjectId(String(req.session.user));
    const creatorFilter = { creator: { $in: [creatorId, String(creatorId)] } };
    findAppointments(creatorFilter)
    .then(appointments => res.json(appointments))
    .catch(err => res.status(500).json({ error: err.message }));
};

exports.apptShow = (req, res) => {
    Appointment.findById(req.params.id).populate('creator', 'firstName lastName')
    .then(appointment => {
        if(!appointment) return res.status(404).json({ error: 'Not found' });
        res.json(appointment);
    })
    .catch(err => res.status(500).json({ error: err.message }));
};

exports.apptCreate = (req, res) => {
    let appointment = new Appointment(req.body);
    appointment.creator = req.session.user;
    appointment.save()
    .then(t => res.status(201).json(t))
    .catch(err => {
        if(err.name === 'ValidationError') return res.status(400).json({ error: err.message });
        res.status(500).json({ error: err.message });
    });
};

exports.apptUpdate = (req, res) => {
    Appointment.findById(req.params.id)
    .then(appointment => {
        if(!appointment) return res.status(404).json({ error: 'Not found' });
        Object.assign(appointment, req.body);
        return appointment.save();
    })
    .then(t => res.json(t))
    .catch(err => {
        if(err.name === 'ValidationError') return res.status(400).json({ error: err.message });
        res.status(500).json({ error: err.message });
    });
};

exports.apptDelete = (req, res) => {
    Appointment.findByIdAndDelete(req.params.id)
    .then(() => res.json({ deleted: true }))
    .catch(err => res.status(500).json({ error: err.message }));
};

exports.patientsIndex = (req, res) => {
    Patient.find()
    .then(patients => res.json(patients))
    .catch(err => res.status(500).json({ error: err.message }));
};

exports.patientShow = (req, res) => {
    Patient.findById(req.params.id)
    .then(patient => {
        if(!patient) return res.status(404).json({ error: 'Not found' });
        res.json(patient);
    })
    .catch(err => res.status(500).json({ error: err.message }));
};

