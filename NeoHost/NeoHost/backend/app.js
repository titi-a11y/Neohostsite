const express=require('express');const app=express();app.use(express.json());app.get('/api/health',(r,s)=>s.json({ok:true}));module.exports=app;
