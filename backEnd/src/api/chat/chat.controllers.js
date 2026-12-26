import AppError from "../../controller/error.controller.js"
import { createConversationService,getRecentConversationRows,searchConversationRows } from "./chat.service.js"

export async function searchConversationController(req,res){
    try{
        const query = typeof req.query.query === "string" ? req.query.query.trim() : ""
        if(!query){
            throw new AppError("Search query is required", 400)
        }

        const limit = req.query.limit
        const results = await searchConversationRows(query, limit)
        res.status(200).json({
            success:true,
            message:"Conversation search completed successfully",
            data:results
        })
    } catch(error){
        throw new AppError(error.message, error.statusCode || 500)
    }
}

export async function getConversationController(req,res){
    try{
        const result=await getRecentConversationRows("100")
        res.status(200).json({
            success:true,
            message:"Conversation fetched successfully",
            data:result
        })
    } catch(error){
        throw new AppError(error.message, error.statusCode || 500)
    }
}

export async function postConversationController(req,res){
    try{
        const {question}=req.body
        if(typeof question !== "string"){
            throw new AppError("Question must be a string", 400)
        }
        if(!question.trim()){
            throw new AppError("Question is required", 400)
        }
        const conversation=await createConversationService(question)
        res.status(201).json({
            success:true,
            message:"Conversation created successfully",
            data:conversation})
    } catch(error){
        throw new AppError(error.message, error.statusCode || 500)
    }
    
}