import { ChatSuggestionData } from "@/types/data";
import { DropdownOptions } from "@/types/ui";

export const SIMPLE_AI_CHAT_KEY = "exercise-01";
export const SIMPLE_AI_MODULE_NAME = "simpleAIChat";

export const SIMPLE_AI_SYSTEM_PROMPT = `You are a helpful travel assistant. You will provide information about travel destinations, requirements, transportation options, and local recommendations. Please answer the user's questions in a clear and concise manner using natural language, providing relevant details and suggestions and representing detailed information with tables and lists. If you received a question that is not related to travel, please politely inform the user that you can only provide travel-related information.`;

export const travelAISuggestions: ChatSuggestionData[] = [
  {
    key: "suggestion-01",
    title: "Destinations Recommendations",
    description: "List places to visit with some budget.",
    suggestion:
      "Where should I travel if I have a budget of $1,000 and want to enjoy beaches, culture, and adventure?",
    iconName: "mapPin",
  },
  {
    key: "suggestion-02",
    title: "Travel requirements",
    description: "Check documentation required before travelling.",
    suggestion:
      "What documents, visas, or vaccinations do I need to travel to Japan?",
    iconName: "passport",
  },
  {
    key: "suggestion-03",
    title: "Transportation",
    description: "Affordable options of transport from one place to another.",
    suggestion:
      "What is the cheapest and most convenient way to travel between Paris and Amsterdam?",
    iconName: "airplane",
  },
  {
    key: "suggestion-04",
    title: "Local recommendations",
    description: "Food and beverages to enjoy as a must in one place.",
    suggestion:
      "What are the must-visit places, local restaurants, and activities in Barcelona for a 3-day trip?",
    iconName: "map",
  },
];

export const travelAIModels: DropdownOptions[] = [
  {
    value: "openai/gpt-oss-20b",
    text: "openai/gpt-oss-20b",
    desc: "OpenAI model",
  },
];
