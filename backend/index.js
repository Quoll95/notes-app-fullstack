const fs = require('fs');

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const helmet = require('helmet');

const monk = require('monk');
const mongo = require('mongodb');

const port = 8000;

const DB_URL = 'localhost:10000/Appunti';
const Grid = require('gridfs-stream');

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:false}));

app.use(morgan('common'));
app.use(helmet());

 // ------ DATABASE -----

const db = new mongo.Db('Appunti', new mongo.Server("127.0.0.1", 10000));

//const db = monk(DB_URL);
// db.then(value=>{
//     console.log('connesso al database!');
// })

var gfs = Grid(db, mongo);

//const listaAppunti = db.get('listaAppunti');

var gfs = Grid(db, mongo);

// ------- HEART EXPRESS APP ------

app.get('/', (req, res) => {
    res.json('dajoje')
})

app.post('/inserisci', (req,res)=>{
    res.send(req.body.pdfData)
    //Perchè da un oggetto vuoto????????
})













app.listen(port, ()=>{
    console.log(`Server running on port ${port}`);  
})

