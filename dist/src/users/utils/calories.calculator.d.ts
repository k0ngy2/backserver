type Goal = 'Похудение' | 'Поддержка' | 'Набор';
type Activity = 'Минимальная активность' | 'Лёгкая активность' | 'Средняя активность' | 'Высокая активность';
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
export declare function calculateCaloriesV2(data: Input): CaloriesResult;
export {};
