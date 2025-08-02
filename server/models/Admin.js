const mongoose=require('mongoose');
const adminSchema=new mongoose.Schema({
    email:{
        type:String,
        unique:true
    },
    password: {
        type:String,
    }
},{
    timestamp:true  
}
);
module.exports=mongoose.model('Admin',adminSchema);