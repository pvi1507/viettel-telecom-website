module.exports=(...roles)=>(req,res,next)=>{if(!req.user||!roles.includes(req.user.role))return res.status(403).json({message:'Forbidden: bạn không có quyền thực hiện thao tác này'});next();};
