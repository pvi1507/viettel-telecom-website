function notFound(req,res,next){res.status(404).json({message:`Không tìm thấy API ${req.originalUrl}`});}
function errorHandler(err,req,res,next){console.error(err);if(err.number===2627||err.number===2601)return res.status(409).json({message:'Email hoặc dữ liệu định danh đã tồn tại'});const status=err.status||500;res.status(status).json({message:status===500?'Đã xảy ra lỗi máy chủ':err.message});}
module.exports={notFound,errorHandler};
