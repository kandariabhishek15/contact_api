import mongooes from "mongoose"

const contactSchema = new mongooes.Schema({
    name:{type:String,require:true},
    email:{type:String,require:true},
    phone:{type:String,require:true},
    type:{type:String,require:true},
    createdAt:{type:Date,default:Date.now},
    user:{type:mongooes.Schema.Types.ObjectId},
})

export const Contact = mongooes.model('Contact',contactSchema)