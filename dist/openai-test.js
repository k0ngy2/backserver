"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
async function pingOpenAI() {
    try {
        const response = await axios_1.default.post("https://api.openai.com/v1/chat/completions", {
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a helpful assistant." },
                { role: "user", content: "Hello! Just testing the API ping via Axios." }
            ],
        }, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_API_KEY}`,
            },
        });
        console.log("Ответ от OpenAI:");
        console.log(response.data.choices[0].message.content);
    }
    catch (error) {
        if (error.response) {
            console.error("HTTP ошибка:", error.response.status, error.response.data);
        }
        else {
            console.error("Ошибка при запросе:", error.message);
        }
    }
}
pingOpenAI();
//# sourceMappingURL=openai-test.js.map