const mongoose=require('mongoose');
const requestSchema=new mongoose.Schema({
    house:{type:mongoose.Schema.Types.ObjectId,ref:'House',required:true},
    tenant:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    message:{type:String,trim:true,default:''},
    status:{type:String,enum:['Pending','Accepted','Declined'],default:'Pending'}
},{timestamps:true});
requestSchema.index({house:1,tenant:1},{unique:true});
module.exports=mongoose.model('Request',requestSchema);