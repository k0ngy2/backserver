type Goal = 'Похудение' | 'Поддержка' | 'Набор';
type Activity =
  | 'Минимальная активность'
  | 'Лёгкая активность'
  | 'Средняя активность'
  | 'Высокая активность';

interface Input {
  age: number;
  height: number;
  weight: number;
  gender: 'М' | 'Ж';
  goal: Goal;
  activity: Activity;
}

interface CaloriesResult {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export function calculateCaloriesV2(data: Input): CaloriesResult {
  const { age, height, weight, gender, goal, activity } = data;

  // 1️⃣ BMR — Mifflin–St Jeor
  const bmr =
    gender === 'М'
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;

  // 2️⃣ Более реалистичные коэффициенты активности
  const activityMultiplier = {
    'Минимальная активность': 1.15,
    'Лёгкая активность': 1.35,
    'Средняя активность': 1.5,
    'Высокая активность': 1.7,
  };

  let calories = bmr * activityMultiplier[activity];

  // 3️⃣ Фиксированная корректировка по цели
  if (goal === 'Похудение') calories -= 400;
  if (goal === 'Набор') calories += 300;

  // 4️⃣ Минимальный безопасный порог
  const minCalories = gender === 'М' ? 1600 : 1400;
  if (calories < minCalories) calories = minCalories;

  calories = Math.round(calories);

  // 5️⃣ Белок (адаптивный)
  let proteinPerKg = 1.6;

  if (goal === 'Похудение') proteinPerKg = 2.1;
  if (goal === 'Набор') proteinPerKg = 1.8;

  if (activity === 'Высокая активность') {
    proteinPerKg += 0.2;
  }

  const protein = Math.round(weight * proteinPerKg);

  // 6️⃣ Жиры — 27% от калорий
  let fat = Math.round((calories * 0.27) / 9);

  // Минимум по физиологии
  const minFat =
    gender === 'М' ? Math.round(weight * 0.8) : Math.round(weight * 0.9);

  if (fat < minFat) fat = minFat;

  // 7️⃣ Углеводы — остаток
  const remainingCalories = calories - (protein * 4 + fat * 9);
  const carbs = Math.round(remainingCalories / 4);

  return {
    calories,
    protein,
    fat,
    carbs,
  };
}
