
import mongoose from 'mongoose';
const {Schema,model}=mongoose;
const replySchema=new Schema({
  author:{type:Schema.Types.ObjectId,ref:'User',required:true},
  authorName:String, organisationName:String,
  content:{type:String,required:true,maxlength:8000},
  parentReplyId:{type:String,default:''},
  likes:[{type:Schema.Types.ObjectId,ref:'User'}],
  createdAt:{type:Date,default:Date.now},
  editedAt:Date
});
const attachmentSchema=new Schema({name:String,url:String,mimeType:String,size:Number});
const discussionSchema=new Schema({
  title:{type:String,required:true,trim:true,maxlength:240},
  content:{type:String,required:true,maxlength:12000},
  topic:{type:String,required:true,index:true},
  tags:{type:[String],default:[]},
  author:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},
  authorName:String,organisation:{type:Schema.Types.ObjectId,ref:'Organisation',default:null},organisationName:String,
  attachments:{type:[attachmentSchema],default:[]},
  replies:{type:[replySchema],default:[]},
  likes:[{type:Schema.Types.ObjectId,ref:'User'}],
  savedBy:[{type:Schema.Types.ObjectId,ref:'User'}],
  views:{type:Number,default:0},
  pinned:{type:Boolean,default:false},
  status:{type:String,enum:['Open','Resolved','Locked'],default:'Open',index:true},
  lastActivityAt:{type:Date,default:Date.now,index:true}
},{timestamps:true});
discussionSchema.index({title:'text',content:'text',topic:'text',tags:'text'});
export const ForumDiscussion=model('ForumDiscussion',discussionSchema);
const groupSchema=new Schema({
 name:{type:String,required:true,trim:true,maxlength:100},description:{type:String,maxlength:1000},
 topic:{type:String,default:'Community Engagement'},createdBy:{type:Schema.Types.ObjectId,ref:'User'},
 members:[{type:Schema.Types.ObjectId,ref:'User'}],createdAt:{type:Date,default:Date.now}
},{timestamps:true});
export const ForumGroup=model('ForumGroup',groupSchema);
