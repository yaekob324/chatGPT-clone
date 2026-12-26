import db from "../../../db/db.config.js";
import  AppError  from "../../controller/error.controller.js";
import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY);

export async function getRecentConversationRows(limit = 5) {
  const limitValue = Number(limit);
  const safeLimit =
    Number.isSafeInteger(limitValue) && limitValue > 0 ? limitValue : 5;
  /* here why do we fetch the rows in decending order and
     then reverse them rather than simply fetching in ascending order */
  const [rows] = await db.query(
    "SELECT id,CONTENT,role,created_at FROM conversations ORDER BY id DESC LIMIT ?",
    [safeLimit],
  );

  rows.reverse();
  return rows;
}

export async function searchConversationRows(query, limit = 20) {
  const limitValue = Number(limit);
  const safeLimit =
    Number.isSafeInteger(limitValue) && limitValue > 0
      ? Math.min(limitValue, 100)
      : 20;
  const searchTerm = `%${query}%`;
  const [rows] = await db.query(
    "SELECT id, CONTENT, role, created_at FROM conversations WHERE CONTENT LIKE ? ORDER BY created_at DESC, id DESC LIMIT ?",
    [searchTerm, safeLimit],
  );
  console.log("Search results:", rows); // Log the search results
  return rows;
}

export async function getAssistantResponse(question,historyRows) {

    try{

        const formattedHistory=historyRows.map(row=>{
        return {
            role:row.role==='assistant' ? 'model' : 'user',
            content:[{text:row.CONTENT}]
        }
        })


       const chat=genAI.chats.create({
        model:process.env.GEMINI_MODEL_NAME,
        config:{
            temperature:0.7,
            maxOutputTokens:2048
        },
        History:formattedHistory,
       });

       const response=await chat.sendMessage({message:question});

       console.log("Assistant response:", response.text);
       console.log("Assistant response metadata:", response.usageMetadata);

       return {response:response.text, tokenCount:response.usageMetadata.totalTokenCount};

    }
    catch(error){
        console.error("Error in getAssistantResponse:",error);
        throw new AppError("Failed to get assistant response",500)
    }
    
    
}

export async function getMessageById(messageId) {
  try {
    const [rows] = await db.execute(
      "SELECT id, CONTENT, role, created_at, token_count FROM conversations WHERE id = ?",
      [messageId],
    );
    if(rows.length === 0) {
      throw new AppError("Message not found", 404);
    }
    console.log(rows[0])
    return {
        id: rows[0].id,
        content: rows[0].CONTENT,
        role: rows[0].role,
        createdAt: rows[0].created_at,
        tokenCount: rows[0].token_count,  
    }
  } catch (error) {
    console.error("Error in getMessageById:", error);
    throw new AppError("Failed to get message by ID", 500);
  }
}

export async function createConversationService(question) {

  try {

    /* insert the question into the database */

    const insertQuery = await db.execute(
      "INSERT INTO conversations (CONTENT, role) VALUES (?, ?)",
      [question, "user"],
    );

    console.log(insertQuery);/* this object have important keys */

    /* fetch the recent conversation rows */

    const historyRows = await getRecentConversationRows("5");

    /* get the assistant's response */

    const assistantResponse = await getAssistantResponse(question, historyRows);

    /* insert the assistant's response into the database */

     const insertAssistantQuery = await db.execute(
        "INSERT INTO conversations (CONTENT, role, token_count) VALUES (?, ?, ?)",
        [assistantResponse.response, "assistant", assistantResponse.tokenCount],
      );
    console.log(insertAssistantQuery);/* this object have important keys */

    /* get the the message by id and return both the user question row and the assistant
    answer row using the getMessagebyId function */

    const userConversation=await getMessageById(insertQuery[0].insertId);
    const assistantConversation=await getMessageById(insertAssistantQuery[0].insertId);

    return {user: userConversation, assistant: assistantConversation};
  } catch (error) {
    throw new AppError(error.message, error.statusCode || 500);
  }
}
