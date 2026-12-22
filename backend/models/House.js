const mongoose=require('mongoose');
const houseSchema=new mongoose.Schema({
    owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    title:{type:String,required:true,trim:true},
    location:{type:String,required:true},
    area:{type:String,required:true},
    rent:{type:Number,required:true,min:1},
    beds:{type:Number,default:1},
    baths:{type:Number,default:1},
    size:{type:Number,required:true},
    type:{type:String,default:'Apartment'},
    furnished:{type:String,default:'Semi-furnished'},
    image:{type:String,default:''},
    description:{type:String,required:true},
    amenities:[String],
    available:{type:Boolean,default:true}
},{timestamps:true});
module.exports=mongoose.model('House',houseSchema);