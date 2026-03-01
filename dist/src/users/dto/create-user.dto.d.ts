export declare enum GenderEnum {
    MALE = "\u041C",
    FEMALE = "\u0416"
}
export declare enum GoalEnum {
    WEIGHT_LOSS = "\u041F\u043E\u0445\u0443\u0434\u0435\u043D\u0438\u0435",
    MAINTENANCE = "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430",
    MUSCLE_GAIN = "\u041D\u0430\u0431\u043E\u0440"
}
export declare class CreateUserDto {
    telegramId: string;
    age?: number;
    height?: number;
    weight?: number;
    gender?: string;
    goal?: string;
    activity?: string;
    timeZone?: string;
    mode?: string;
    usedReferralCode?: string;
}
