const express = require('express');
const path = require('path');
const morgan = require("morgan");
const apiRoutes = require('./routes/apiRoutes');
const methodOverride = require('method-override');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');

const app = express();

let port = 8000;
let host = 'localhost';

mongoose.connect('mongodb://localhost:27017/emrs')
.then(()=>{
    app.listen(port, host, () => {
        console.log('Server is running on port', port);
    });
})
.catch(err=>console.log(err.message));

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

// The React app owns all page routes; Express exposes only its JSON API.
app.use('/api', apiRoutes);

// Serve the React build in production. Every non-API URL is a React Router route.
const clientDist = path.join(__dirname, 'client', 'dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
        return next();
    }
    res.sendFile(path.join(clientDist, 'index.html'), err => {
        if (err) next();
    });
});

app.use((req, res, next) => {
    if(req.path.startsWith('/api')) {
        return res.status(404).json({ error: 'API route not found' });
    }
    let err = new Error('The server cannot locate ' + req.url);
    err.status = 404;
    next(err);
});

app.use((err, req, res, next)=>{
    if(req.path.startsWith('/api')) {
        return res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
    }
    if(!err.status) {
        err.status = 500;
        next(err);
        err.message = ("Internal Server Error");
    }

    res.status(err.status);
    res.render('error', {error: err});
});
