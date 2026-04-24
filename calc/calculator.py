from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse, FileResponse
from pydantic import BaseModel
import re
import os

app = FastAPI()

# Mount static files
static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")


class CalculationRequest(BaseModel):
    expression: str


@app.get("/")
async def root():
    """Serve the calculator UI"""
    html_file = os.path.join(os.path.dirname(__file__), "static", "index.html")
    return FileResponse(html_file)


@app.post("/api/calc")
async def calculate(request: CalculationRequest):
    """
    Calculate the result of a mathematical expression.
    Supports: +, -, *, /, %, ^, and parentheses
    """
    try:
        expression = request.expression.strip()
        
        # Validate expression (only allow numbers, operators, and parentheses)
        if not re.match(r"^[0-9+\-*/%().\s^]+$", expression):
            return JSONResponse(
                status_code=400,
                content={"error": "Invalid characters in expression"}
            )
        
        # Replace ^ with ** for exponentiation
        expression = expression.replace("^", "**")
        
        # Evaluate the expression
        result = eval(expression)
        
        return {
            "expression": request.expression,
            "result": result,
            "success": True
        }
    except ZeroDivisionError:
        return JSONResponse(
            status_code=400,
            content={"error": "Division by zero"}
        )
    except Exception as e:
        return JSONResponse(
            status_code=400,
            content={"error": str(e)}
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)