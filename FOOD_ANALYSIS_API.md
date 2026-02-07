# Food Nutrition Analysis API Examples

## POST /food-analysis/analyze

Анализирует блюдо по фото или текстовому описанию и возвращает подробную информацию о составе и калорийности.

### Request Body (Text Analysis)

```json
{
  "text": "Салат Цезарь с курицей на 300 грамм"
}
```

### Request Body (Image Analysis)

```json
{
  "image": "base64_encoded_image_data"
}
```

### Response Format

```json
{
  "dish": "Салат Цезарь с курицей",
  "ingredients": [
    {
      "name": "Курица (отварная)",
      "amount_g": 120
    },
    {
      "name": "Романо салат",
      "amount_g": 80
    },
    {
      "name": "Пармезан",
      "amount_g": 20
    },
    {
      "name": "Соус Цезарь",
      "amount_g": 40
    },
    {
      "name": "Сухарики",
      "amount_g": 15
    }
  ],
  "estimated_weight_g": 275,
  "nutrition": {
    "per_100g": {
      "calories": 195.6,
      "protein": 18.5,
      "fat": 10.2,
      "carbs": 8.9
    },
    "total": {
      "calories": 539,
      "protein": 51,
      "fat": 28,
      "carbs": 24.5
    }
  }
}
```

## cURL Examples

### Text Analysis

```bash
curl -X POST http://localhost:3000/food-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Борщ украинский со сметаной"
  }'
```

### Image Analysis (with base64 encoded image)

```bash
curl -X POST http://localhost:3000/food-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "image": "/9j/4AAQSkZJRgABAQAA..."
  }'
```

## How to Convert Image to Base64

### Using PowerShell:

```powershell
$imageBytes = [System.IO.File]::ReadAllBytes("C:\path\to\image.jpg")
$base64String = [System.Convert]::ToBase64String($imageBytes)
Write-Host $base64String
```

### Using Python:

```python
import base64

with open('image.jpg', 'rb') as f:
    base64_string = base64.b64encode(f.read()).decode('utf-8')
    print(base64_string)
```

## Error Handling

### Missing Input

```json
{
  "statusCode": 400,
  "message": "Either image (base64) or text description is required",
  "error": "Bad Request"
}
```

### Both Image and Text Provided

```json
{
  "statusCode": 400,
  "message": "Provide either image or text, not both",
  "error": "Bad Request"
}
```

### Analysis Failed

```json
{
  "statusCode": 500,
  "message": "Failed to analyze food nutrition",
  "error": "Internal Server Error",
  "details": "AI unable to analyze food from provided input"
}
```

## Implementation Notes

- The endpoint uses `gpt-4o` model for image analysis
- The endpoint uses `gpt-4o-mini` model for text analysis
- Both responses are validated using `gpt-4o` with a validator prompt
- Make sure `OPENAI_API_KEY` is set in the `.env` file
- Maximum tokens per request: 1024
