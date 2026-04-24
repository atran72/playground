# Modern Calculator

A sleek, modern calculator web application built with FastAPI and vanilla JavaScript. Features a beautiful gradient UI with real-time calculations and keyboard support.

## Features

- **Modern UI**: Gradient purple theme with smooth animations and responsive design
- **RESTful API**: `/api/calc` endpoint for mathematical expression evaluation
- **Expression History**: Shows the previous calculation and its result
- **Keyboard Support**:
  - `Enter` to calculate
  - `Backspace` to delete last character
  - `Escape` to clear display
- **Advanced Functions**: 
  - Basic operations: `+`, `-`, `×`, `÷`
  - Exponentiation: `^` (e.g., `2^3 = 8`)
  - Square root: `sqrt()`
  - Parentheses for grouping expressions
  - Sign toggle: `±`
- **Mobile Responsive**: Works seamlessly on mobile and desktop devices
- **Error Handling**: Graceful error messages for invalid expressions and division by zero

## Project Structure

```
calc/
├── calculator.py           # FastAPI application
├── static/
│   ├── index.html         # Calculator UI
│   ├── style.css          # Styling
│   └── script.js          # Frontend logic
└── requirements.txt       # Python dependencies
```

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

Or manually install:

```bash
pip install fastapi uvicorn pydantic
```

### 2. Run the Application

```bash
python calculator.py
```

Or with auto-reload for development:

```bash
uvicorn calculator:app --reload
```

### 3. Access the Calculator

Open your browser and navigate to:

```
http://localhost:8000
```

## API Usage

### POST `/api/calc`

Calculates the result of a mathematical expression.

**Request Body:**
```json
{
  "expression": "2 + 2 * 3"
}
```

**Success Response:**
```json
{
  "expression": "2 + 2 * 3",
  "result": 8,
  "success": true
}
```

**Error Response:**
```json
{
  "error": "Division by zero"
}
```

### Supported Operators

| Operator | Symbol | Example |
|----------|--------|---------|
| Addition | `+` | `5 + 3` |
| Subtraction | `-` | `10 - 4` |
| Multiplication | `*` | `6 * 7` |
| Division | `/` | `20 / 4` |
| Modulo | `%` | `10 % 3` |
| Exponentiation | `^` | `2 ^ 3` |
| Square Root | `sqrt()` | `sqrt(16)` |

## Examples

| Expression | Result |
|------------|--------|
| `10 + 5` | `15` |
| `20 - 8` | `12` |
| `6 * 7` | `42` |
| `100 / 4` | `25` |
| `2 ^ 8` | `256` |
| `sqrt(144)` | `12` |
| `(10 + 5) * 2` | `30` |

## Technologies Used

- **Backend**: FastAPI (Python web framework)
- **Server**: Uvicorn (ASGI server)
- **Validation**: Pydantic (data validation)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript

## License

MIT
