#!/usr/bin/env pwsh
# PowerShell script to test the food analysis API

$apiUrl = "http://localhost:3000/food-analysis/analyze"

# Test 1: Analyze text description
Write-Host "=== Test 1: Analyzing text description ===" -ForegroundColor Cyan

$textRequest = @{
    text = "Паста с соусом болоньезе и пармезаном"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri $apiUrl `
        -Method Post `
        -Headers @{"Content-Type" = "application/json"} `
        -Body $textRequest `
        -UseBasicParsing

    $result = $response.Content | ConvertFrom-Json
    
    Write-Host "✅ Success!" -ForegroundColor Green
    Write-Host "Dish: $($result.dish)" -ForegroundColor Yellow
    Write-Host "Total Calories: $($result.nutrition.total.calories)" -ForegroundColor Yellow
    Write-Host "Per 100g Calories: $($result.nutrition.per_100g.calories)" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Full response:" -ForegroundColor Cyan
    Write-Host ($result | ConvertTo-Json -Depth 10) -ForegroundColor White
} catch {
    Write-Host "❌ Error:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    if ($_.ErrorDetails) {
        Write-Host $_.ErrorDetails.Message -ForegroundColor Red
    }
}

Write-Host ""
Write-Host ""

# Test 2: Test error handling - empty request
Write-Host "=== Test 2: Error handling - empty request ===" -ForegroundColor Cyan

$emptyRequest = @{
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri $apiUrl `
        -Method Post `
        -Headers @{"Content-Type" = "application/json"} `
        -Body $emptyRequest `
        -UseBasicParsing
} catch {
    $errorContent = $_.ErrorDetails.Message | ConvertFrom-Json
    Write-Host "✅ Error handling works!" -ForegroundColor Green
    Write-Host "Error: $($errorContent.message)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host ""

# Test 3: Test error handling - both image and text
Write-Host "=== Test 3: Error handling - both parameters provided ===" -ForegroundColor Cyan

$bothRequest = @{
    text = "Some text"
    image = "some_base64_data"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri $apiUrl `
        -Method Post `
        -Headers @{"Content-Type" = "application/json"} `
        -Body $bothRequest `
        -UseBasicParsing
} catch {
    $errorContent = $_.ErrorDetails.Message | ConvertFrom-Json
    Write-Host "✅ Validation works!" -ForegroundColor Green
    Write-Host "Error: $($errorContent.message)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "All tests completed!" -ForegroundColor Green
