import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas.chat import ChatRequest, ChatResponse
from graph.langgraph_flow import multi_model_app
from utils.logger import logger
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI Multi-Model Chat Aggregator")

# CORS setup for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all origins for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/chat", response_model=ChatResponse)
async def chat_interaction(request: ChatRequest):
    """
    Main entry point for multi-model chat interaction.
    Input prompt and selected models are processed through LangGraph.
    """
    logger.info(f"Incoming Request - Models: {request.models} - Prompt: {request.prompt[:50]}...")
    
    if not request.prompt.strip():
        logger.warning("Rejected Request: Empty Prompt")
        raise HTTPException(status_code=400, detail="Prompt cannot be empty")
    
    if not request.models:
        logger.warning("Rejected Request: No models selected")
        raise HTTPException(status_code=400, detail="At least one model must be selected")

    initial_state = {
        "prompt": request.prompt,
        "models": request.models,
        "responses": {},
        "errors": {}
    }

    try:
        final_state = await multi_model_app.ainvoke(initial_state)
        
        logger.info(f"Interaction Complete - Success models: {[m for m,e in final_state['errors'].items() if e is None]}")
        return ChatResponse(
            responses=final_state["responses"],
            errors=final_state["errors"]
        )
    except Exception as e:
        logger.error(f"Global Request Failure: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
