const express = require('express');
const path = require('path');
const morgan = require("morgan");
const apptRoutes = require('./routes/apptRoutes');
const mainRoutes = require('./routes/mainRoutes');
const userRoutes = require('./routes/userRoutes');
const watchRoutes = require('./routes/watchRoutes');
//const patientRoutes = require('./routes/patientRoutes');
const apiRoutes = require('./routes/apiRoutes');
const methodOverride = require('method-override');
const mongoose = require('mongoose');
const mysql = require('mysql');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');

const app = express();

let port = 8000;
let host = 'localhost';
app.set('view engine', 'ejs');

mongoose.connect('mongodb://localhost:27017/emrs')
.then(()=>{
    app.listen(port, host, () => {
        console.log('Server is running on port', port);
    });
})
.catch(err=>console.log(err.message));

app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(morgan('tiny'));
app.use(methodOverride('_method'));

app.use(session({
    secret: 'secretstring',
    resave: false,
    saveUninitialized: false,
    // cookie: for 1 hour
    cookie: {maxAge: 60*60*1000},
    store: MongoStore.create({mongoUrl: 'mongodb://localhost:27017/emrs'})
}));

app.use(flash());

// prints app session
app.use((req, res, next)=>{
    res.locals.user = req.session.user||null;
    res.locals.successMessages = req.flash('success');
    res.locals.errorMessages = req.flash('error');
    next();
});

//set up routes
app.use('/', mainRoutes);
app.use('/appts', apptRoutes);
app.use('/users', userRoutes);
app.use('/watches', watchRoutes);
//app.use('/patients', patientRoutes);
app.use('/api', apiRoutes);

// Serve React build if present (production). Non-API routes fall back to client SPA.
const clientDist = path.join(__dirname, 'client', 'dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/users') || req.path.startsWith('/appts') || req.path.startsWith('/watches')) {
        return next();
    }
    res.sendFile(path.join(clientDist, 'index.html'), err => {
        if (err) next();
    });
});

app.use((req, res, next) => {
    let err = new Error('The server cannot locate ' + req.url);
    err.status = 404;
    next(err);
});

app.use((err, req, res, next)=>{
    if(!err.status) {
        err.status = 500;
        next(err);
        err.message = ("Internal Server Error");
    }

    res.status(err.status);
    res.render('error', {error: err});
});
