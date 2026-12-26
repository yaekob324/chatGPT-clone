import express from "express"
import { getConversationController, postConversationController, searchConversationController } from "./chat.controllers.js"
const chatRouter=express.Router()
/* api/chat/converstion GET */
chatRouter.get("/conversation",getConversationController)
/* api/chat/converstion POST */
chatRouter.post("/conversation",postConversationController)

export default chatRouter;