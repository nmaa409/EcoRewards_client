import { useEffect } from "react";
 
export default function Chatbot() {
 
  useEffect(() => {
    // Async function to fetch token and identify user
    async function initChatbase() {
      try {
        // 1️⃣ Fetch token from backend
        const res = await fetch("http://localhost:5000/token");
        const data = await res.json();
 
        // 2️⃣ Send token to Chatbase
        // Use data.token (from server), not 'token' directly
        window.chatbase("identify", { token: data.token });
 
        console.log("User identified with Chatbase");
 
      } catch (err) {
        console.error("Failed to identify user:", err);
      }
    }
 
    // Call the async function
    initChatbase();
  }, []);
 
  return (
    <div>
      {/* Chatbase widget will appear automatically */}
    </div>
  );
}