const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());
const URL = 'mongodb://localhost:27017/examprep'
mongoose.connect(URL)
.then(()=>{
    console.log("successfull")
})
.catch((er)=>{
    console.log('error is ${er}')
})
// api started
app.use('/api/examinee',require ('./routes/examineeRoute'))
// admin api started
app.use('/api/admin',require ('./routes/adminRoutes'))
//session route
app.use('/api/session/',require('./routes/sessionRoute'))


// api ended

app.listen(5000,()=>{
    console.log("server is running on port 5000")
})