
export default class AppError extends Error{

    constructor(message,statusCode){
        super(message)
        this.statusCode=statusCode
        this.name="AppError"
    }
}


export function errorHandler(err,req,res,next){

    if(res.headersSent){
        return next(err)
    }

    if(err instanceof AppError){
        res.status(err.statusCode).json({error:err.message})
    }else {
        res.status(500).json({error:"Internal Server Error"})
    }
}