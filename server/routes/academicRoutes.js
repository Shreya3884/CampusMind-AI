import {Router} from "express";
import {Subject,Attendance,Assignment,Task} from "../models/Academic.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const r=Router();
const models={subjects:Subject,attendance:Attendance,assignments:Assignment,tasks:Task};
for(const [path,Model] of Object.entries(models)){
  r.get(`/${path}`,asyncHandler(async(req,res)=>{
    const docs=await Model.find({user:req.user.id}).sort({createdAt:-1}).populate(path==="attendance"||path==="assignments"||path==="tasks"?"subject":"");
    res.json(docs);
  }));
  r.post(`/${path}`,asyncHandler(async(req,res)=>{
    const doc=await Model.create({...req.body,user:req.user.id}); res.status(201).json(doc);
  }));
  r.patch(`/${path}/:id`,asyncHandler(async(req,res)=>{
    const doc=await Model.findOneAndUpdate({_id:req.params.id,user:req.user.id},{$set:req.body},{new:true,runValidators:true});
    if(!doc)return res.status(404).json({message:"Record not found"}); res.json(doc);
  }));
  r.delete(`/${path}/:id`,asyncHandler(async(req,res)=>{
    const doc=await Model.findOneAndDelete({_id:req.params.id,user:req.user.id});
    if(!doc)return res.status(404).json({message:"Record not found"}); res.json({message:"Deleted"});
  }));
}
r.get("/dashboard",asyncHandler(async(req,res)=>{
  const [subjects,attendance,assignments,tasks]=await Promise.all([
    Subject.countDocuments({user:req.user.id}),Attendance.find({user:req.user.id}),
    Assignment.find({user:req.user.id}),Task.find({user:req.user.id})
  ]);
  const present=attendance.filter(a=>a.status==="present").length;
  res.json({subjects,attendancePercentage:attendance.length?Math.round(present/attendance.length*100):0,totalClasses:attendance.length,presentClasses:present,pendingAssignments:assignments.filter(a=>a.status!=="completed").length,completedAssignments:assignments.filter(a=>a.status==="completed").length,totalTasks:tasks.length});
}));
r.get("/attendance/summary",asyncHandler(async(req,res)=>{
  const rows=await Attendance.find({user:req.user.id}).populate("subject","name targetAttendance");
  const map={}; for(const row of rows){const id=row.subject?._id?.toString();if(!id)continue;map[id]??={subject:row.subject.name,target:row.subject.targetAttendance,total:0,present:0};map[id].total++;if(row.status==="present")map[id].present++;}
  res.json(Object.values(map).map(x=>({...x,percentage:x.total?Math.round(x.present/x.total*100):0})));
}));
export default r;