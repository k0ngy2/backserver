import axios from 'axios';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY; // Убедись, что ключ установлен

async function pingOpenAI() {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: "Hello! Just testing the API ping via Axios." }
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_API_KEY}`,
        },
      }
    );

    console.log("Ответ от OpenAI:");
    console.log(response.data.choices[0].message.content);
  } catch (error) {
    if (error.response) {
      console.error("HTTP ошибка:", error.response.status, error.response.data);
    } else {
      console.error("Ошибка при запросе:", error.message);
    }
  }
}

pingOpenAI();
