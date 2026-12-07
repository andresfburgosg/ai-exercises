import ChatAI from "@/components/chat/ChatAI";
import { Suspense } from "react";

export default async function SimpleAIChatPage() {
  return (
    <Suspense fallback={<div>Loading Simple AI Chat...</div>}>
      <ChatAI />
    </Suspense>
  );
}
