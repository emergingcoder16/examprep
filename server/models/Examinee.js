const mongoose=require ('mongoose');
const examineeScchema=new mongoose.Schema({
    name:{
       type: String,
        required:true,
    },
email:{
    type:String,
    required:true
},
number:{
    type:String,
    required:true
},
address:{
    type:String,
    required:true
},
password:{
    type:String,
    required:true
},
college:{
    type:String,
    required:true
},
qualification:{
    type:String,
    required:true
},
Status:{
    enum:['active','inactive','delete']
}
})
module.exports = mongoose.model('Examinee',examineeScchema);