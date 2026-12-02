
import {Router} from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import {ForumDiscussion,ForumGroup} from '../models/forum.js';
import {protect,allow} from '../middleware/auth.js';
const r=Router();r.use(protect);
const topics=['Early Warning & Alerts','Conflict Prevention','Responses & Security','Peace Actions','Community Engagement','M&E and Learning','Tools and Resources'];
const uploadDir=path.resolve(process.env.UPLOAD_DIR||'uploads','forum');
fs.mkdirSync(uploadDir,{recursive:true});
const storage=multer.diskStorage({
 destination:(req,file,cb)=>cb(null,uploadDir),
 filename:(req,file,cb)=>cb(null,crypto.randomBytes(16).toString('hex')+path.extname(file.originalname).slice(0,12))
});
const upload=multer({storage,limits:{fileSize:20*1024*1024,files:5},fileFilter:(req,file,cb)=>{
 const allowed=/^(image\/(jpeg|png|gif|webp)|application\/pdf|application\/msword|application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.document|application\/vnd\.ms-excel|application\/vnd\.openxmlformats-officedocument\.spreadsheetml\.sheet|video\/mp4|audio\/(mpeg|mp4|wav))$/i;
 cb(null,allowed.test(file.mimetype));
}});
const safeUser=u=>({id:u._id,name:u.name,organisation:u.organisation?.name||''});
const shape=d=>({...d.toObject(),author:{_id:d.author?._id||d.author,name:d.author?.name||d.authorName||'Hub member',organisation:d.organisation?.name||d.organisationName||''},likesCount:d.likes?.length||0,repliesCount:d.replies?.length||0});
r.get('/topics',(q,s)=>s.json(topics));
r.get('/members',async(q,s)=>{try{const users=await (await import('../models/index.js')).User.find({active:true}).select('name role organisation').populate('organisation','name').sort({name:1}).limit(150).lean();s.json(users.map(u=>({_id:u._id,name:u.name,role:u.role,organisation:u.organisation?.name||''})));}catch(e){s.status(500).json({message:'Unable to load forum members.'});}});
r.get('/groups',async(q,s)=>{try{const groups=await ForumGroup.find().populate('createdBy','name').sort({createdAt:-1}).limit(100).lean();s.json(groups.map(g=>({...g,membersCount:g.members?.length||0})));}catch(e){s.status(500).json({message:'Unable to load groups.'});}});
r.post('/groups',async(q,s)=>{try{const name=String(q.body.name||'').trim();if(!name)return s.status(400).json({message:'Group name is required.'});const g=await ForumGroup.create({name,description:String(q.body.description||'').slice(0,1000),topic:q.body.topic||topics[4],createdBy:q.user._id,members:[q.user._id]});s.status(201).json(g);}catch(e){s.status(500).json({message:'Unable to create group.'});}});
r.post('/groups/:id/join',async(q,s)=>{const g=await ForumGroup.findById(q.params.id);if(!g)return s.status(404).json({message:'Group not found.'});const joined=g.members.some(id=>String(id)===String(q.user._id));if(joined)g.members=g.members.filter(id=>String(id)!==String(q.user._id));else g.members.push(q.user._id);await g.save();s.json({joined:!joined,membersCount:g.members.length});});
r.post('/upload',upload.array('files',5),async(q,s)=>{s.json((q.files||[]).map(f=>({name:f.originalname,url:`/uploads/forum/${f.filename}`,mimeType:f.mimetype,size:f.size})));});
r.get('/',async(q,s)=>{try{const filter={};if(q.query.topic)filter.topic=q.query.topic;if(q.query.status)filter.status=q.query.status;if(q.query.mine==='true')filter.author=q.user._id;if(q.query.saved==='true')filter.savedBy=q.user._id;if(q.query.unanswered==='true')filter['replies.0']={$exists:false};if(q.query.q){const term=String(q.query.q).trim().slice(0,120);filter.$or=[{title:{$regex:term,$options:'i'}},{content:{$regex:term,$options:'i'}},{topic:{$regex:term,$options:'i'}},{tags:{$regex:term,$options:'i'}}];}
 const rows=await ForumDiscussion.find(filter).populate('author','name').populate('organisation','name').sort({pinned:-1,lastActivityAt:-1}).limit(100);
 if(q.query.sort==='trending')rows.sort((a,b)=>((b.likes?.length||0)*3+(b.replies?.length||0)*2+(b.views||0)*0.02)-((a.likes?.length||0)*3+(a.replies?.length||0)*2+(a.views||0)*0.02));
 if(q.query.sort==='views')rows.sort((a,b)=>(b.views||0)-(a.views||0));
 s.json(rows.map(shape));}catch(e){s.status(500).json({message:'Unable to load discussions.'});}});
r.post('/',async(q,s)=>{try{const title=String(q.body.title||'').trim(),content=String(q.body.content||'').trim(),topic=String(q.body.topic||'');if(!title||!content||!topics.includes(topic))return s.status(400).json({message:'Title, content and a valid topic are required.'});const d=await ForumDiscussion.create({title,content,topic,tags:(Array.isArray(q.body.tags)?q.body.tags:[]).map(x=>String(x).trim().slice(0,40)).filter(Boolean).slice(0,8),attachments:Array.isArray(q.body.attachments)?q.body.attachments.slice(0,5):[],author:q.user._id,authorName:q.user.name,organisation:q.user.organisation?._id,organisationName:q.user.organisation?.name,lastActivityAt:new Date()});s.status(201).json(shape(d));}catch(e){s.status(500).json({message:'Unable to create discussion.'});}});
r.get('/:id',async(q,s)=>{try{const d=await ForumDiscussion.findById(q.params.id).populate('author','name').populate('organisation','name');if(!d)return s.status(404).json({message:'Discussion not found.'});d.views=(d.views||0)+1;await d.save();s.json(shape(d));}catch(e){s.status(400).json({message:'Invalid discussion.'});}});
r.post('/:id/replies',async(q,s)=>{try{const d=await ForumDiscussion.findById(q.params.id);if(!d)return s.status(404).json({message:'Discussion not found.'});if(d.status==='Locked')return s.status(403).json({message:'This discussion is locked.'});const content=String(q.body.content||'').trim();if(!content)return s.status(400).json({message:'Reply cannot be empty.'});d.replies.push({author:q.user._id,authorName:q.user.name,organisationName:q.user.organisation?.name||'',content,parentReplyId:String(q.body.parentReplyId||'')});d.lastActivityAt=new Date();await d.save();s.json(shape(d));}catch(e){s.status(500).json({message:'Unable to post reply.'});}});
r.post('/:id/like',async(q,s)=>{const d=await ForumDiscussion.findById(q.params.id);if(!d)return s.status(404).json({message:'Discussion not found.'});const liked=d.likes.some(id=>String(id)===String(q.user._id));if(liked)d.likes=d.likes.filter(id=>String(id)!==String(q.user._id));else d.likes.push(q.user._id);await d.save();s.json({liked:!liked,likesCount:d.likes.length});});
r.post('/:id/save',async(q,s)=>{const d=await ForumDiscussion.findById(q.params.id);if(!d)return s.status(404).json({message:'Discussion not found.'});const saved=d.savedBy.some(id=>String(id)===String(q.user._id));if(saved)d.savedBy=d.savedBy.filter(id=>String(id)!==String(q.user._id));else d.savedBy.push(q.user._id);await d.save();s.json({saved:!saved});});
r.post('/:id/resolve',async(q,s)=>{const d=await ForumDiscussion.findById(q.params.id);if(!d)return s.status(404).json({message:'Discussion not found.'});if(String(d.author)!==String(q.user._id)&&!['System Administrator','Administrator'].includes(q.user.role))return s.status(403).json({message:'Only the author or an administrator can resolve this discussion.'});d.status=d.status==='Resolved'?'Open':'Resolved';await d.save();s.json({status:d.status});});
r.delete('/:id',async(q,s)=>{const d=await ForumDiscussion.findById(q.params.id);if(!d)return s.status(404).json({message:'Discussion not found.'});if(String(d.author)!==String(q.user._id)&&!['System Administrator','Administrator'].includes(q.user.role))return s.status(403).json({message:'Not permitted.'});await d.deleteOne();s.json({deleted:true});});
r.post('/:id/report',async(q,s)=>{try{const {AuditLog}=await import('../models/index.js');await AuditLog.create({action:'forum.report',entity:'ForumDiscussion',entityId:q.params.id,user:q.user._id,details:{reason:String(q.body.reason||'').slice(0,500)}});s.json({reported:true});}catch(e){s.status(500).json({message:'Unable to submit report.'});}});
export default r;
