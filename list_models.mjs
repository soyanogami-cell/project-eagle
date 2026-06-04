import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = "AIzaSyA0pJnm-ybnVdUr-vw6ni0RN0oVhbRPd8w";

async function run() {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
  const data = await response.json();
  console.log("Full response data:", data);
  if (data.models) {
    console.log("Gemini models:\n" + data.models.map(m => m.name).filter(n => n.includes("gemini")).join('\n'));
  }
}
run();
