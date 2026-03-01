"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateCaloriesV2 = calculateCaloriesV2;
function calculateCaloriesV2(data) {
    const { age, height, weight, gender, goal, activity } = data;
    const bmr = gender === 'М'
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;
    const activityMultiplier = {
        'Минимальная активность': 1.15,
        'Лёгкая активность': 1.35,
        'Средняя активность': 1.5,
        'Высокая активность': 1.7,
    };
    let calories = bmr * activityMultiplier[activity];
    if (goal === 'Похудение')
        calories -= 400;
    if (goal === 'Набор')
        calories += 300;
    const minCalories = gender === 'М' ? 1600 : 1400;
    if (calories < minCalories)
        calories = minCalories;
    calories = Math.round(calories);
    let proteinPerKg = 1.6;
    if (goal === 'Похудение')
        proteinPerKg = 2.1;
    if (goal === 'Набор')
        proteinPerKg = 1.8;
    if (activity === 'Высокая активность') {
        proteinPerKg += 0.2;
    }
    const protein = Math.round(weight * proteinPerKg);
    let fat = Math.round((calories * 0.27) / 9);
    const minFat = gender === 'М' ? Math.round(weight * 0.8) : Math.round(weight * 0.9);
    if (fat < minFat)
        fat = minFat;
    const remainingCalories = calories - (protein * 4 + fat * 9);
    const carbs = Math.round(remainingCalories / 4);
    return {
        calories,
        protein,
        fat,
        carbs,
    };
}
//# sourceMappingURL=calories.calculator.js.map