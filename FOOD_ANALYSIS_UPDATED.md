# Food Analysis API - Updated Documentation

## Overview

The Food Analysis API has been updated to accept image URLs instead of Base64 encoded images. This is optimized for integration with Telegram bot API and other external file sources.

## Endpoints

### POST `/food-analysis/analyze`

Analyzes food nutrition from either text description or image URL.

#### Parameters

**Query Parameters:**

- `mode` (optional): `test` (default, uses gpt-4o-mini) or `deployment` (uses gpt-4o)
- `text` (optional): Text description of the dish
- `imageUrl` (optional): Direct URL to the image (e.g., from Telegram bot API)

**Request Body (JSON):**

```json
{
  "text": "buckwheat 100 grams",
  "imageUrl": "https://api.telegram.org/file/bot{TOKEN}/{file_path}"
}
```

#### Usage Examples

**1. Text Analysis via Query Parameter:**

```bash
curl -X POST "http://localhost:3000/food-analysis/analyze?mode=test&text=pasta%20carbonara%20300g"
```

**2. Text Analysis via JSON Body:**

```bash
curl -X POST http://localhost:3000/food-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "grilled chicken 200g with rice 150g"}'
```

**3. Image Analysis via Query Parameter:**

```bash
curl -X POST "http://localhost:3000/food-analysis/analyze?mode=deployment&imageUrl=https://api.telegram.org/file/bot{TOKEN}/{file_path}"
```

**4. Image Analysis via JSON Body:**

```bash
curl -X POST http://localhost:3000/food-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "imageUrl": "https://api.telegram.org/file/bot8298054149:AAEvmXLe747wpZKh4V56_fRWeO042KES-7c/photos/file_16.jpg"
  }'
```

**5. Using Deployment Mode (gpt-4o):**

```bash
curl -X POST "http://localhost:3000/food-analysis/analyze?mode=deployment" \
  -H "Content-Type: application/json" \
  -d '{"text": "salad with chicken and vegetables"}'
```

#### Response Format

**Success (201 Created):**

```json
{
  "dish": "buckwheat",
  "ingredients": [
    {
      "name": "buckwheat",
      "amount_g": 100
    }
  ],
  "estimated_weight_g": 100,
  "nutrition": {
    "per_100g": {
      "calories": 343,
      "protein": 13.3,
      "fat": 3.4,
      "carbs": 72
    },
    "total": {
      "calories": 343,
      "protein": 13.3,
      "fat": 3.4,
      "carbs": 72
    }
  }
}
```

**Error (400 Bad Request):**

```json
{
  "message": "Either imageUrl or text description is required...",
  "error": "Bad Request",
  "statusCode": 400
}
```

#### Mode Comparison

| Mode         | Model       | Speed     | Cost         | Use Case                    |
| ------------ | ----------- | --------- | ------------ | --------------------------- |
| `test`       | gpt-4o-mini | ⚡ Fast   | 💰 Cheap     | Development, quick analysis |
| `deployment` | gpt-4o      | 🐢 Slower | 💵 Expensive | Production, complex images  |

## Key Changes from Previous Version

### Before (Base64)

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABA..."
}
```

### After (URL)

```json
{
  "imageUrl": "https://api.telegram.org/file/bot{TOKEN}/{file_path}"
}
```

## Features

✅ **Direct URL Support** - No need to convert images to Base64  
✅ **Telegram Integration Ready** - Works directly with Telegram bot file URLs  
✅ **Dual Mode API** - Switch between fast (gpt-4o-mini) and powerful (gpt-4o) models  
✅ **Two-Stage Validation** - Analyzer + Validator pipeline  
✅ **Comprehensive Logging** - Full debug information for all API calls

## Integration with Telegram Bot

When receiving photos from Telegram, the flow is:

1. Telegram bot receives photo
2. Bot gets file info: `https://api.telegram.org/bot{TOKEN}/getFile?file_id={file_id}`
3. Bot extracts `file_path` from response
4. Bot sends to your Food Analysis API:

```json
{
  "imageUrl": "https://api.telegram.org/file/bot{TOKEN}/{file_path}"
}
```

5. API forwards URL to OpenAI for analysis
6. Results returned

## Architecture

### Validation Pipeline

```
Input (text/imageUrl)
      ↓
Analysis Service (gpt-4o or gpt-4o-mini)
      ↓
Validator Service (gpt-4o)
      ↓
Response
```

### Components

- **NutritionController** - REST endpoint routing
- **NutritionService** - OpenAI integration and analysis logic
- **PROMPT_TEXT_SYSTEM** - Instructions for text analysis
- **PROMPT_PHOTO_SYSTEM** - Instructions for image analysis
- **PROMPT_VALIDATOR_SYSTEM** - Instructions for validation

## Error Handling

The API handles several error cases:

- **Missing input** - Either imageUrl or text must be provided
- **Both parameters** - Cannot provide both imageUrl and text
- **Invalid mode** - Mode must be "test" or "deployment"
- **API failures** - Comprehensive error messages from OpenAI

## Performance Notes

- **Text Analysis**: 2-3 seconds (gpt-4o-mini) / 2-3 seconds (gpt-4o)
- **Image Analysis**: Depends on OpenAI's ability to download the image
- **Telegram URLs**: Requires valid bot token and file_path

## Environment Variables Required

```
OPENAI_API_KEY=sk-...
```

## Testing

### Quick Test

```bash
npm run build
npm start

# In another terminal
curl -X POST "http://localhost:3000/food-analysis/analyze?text=pasta%20carbonara"
```

All endpoints are ready for production deployment! 🚀
