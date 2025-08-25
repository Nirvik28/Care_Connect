import React, { useState } from "react";

function ChatBox() {
  const [messages, setMessages] = useState([
    { sender: "Doctor", text: "Hello, how are you feeling today?" },
    { sender: "You", text: "I'm feeling much better, thank you!" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { sender: "You", text: input }]);
    setInput("");
  };

  return (
    //className="bg-white shadow-md rounded-xl p-6 max-w-md mx-auto border border-gray-200 flex flex-col h-96"
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Chat Box</h2>

      <div className="flex-1 overflow-y-auto space-y-2 mb-4 p-2 bg-gray-50 rounded-md">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-2 rounded-md max-w-[70%] ${
              msg.sender === "You"
                ? "bg-blue-500 text-white self-end ml-auto"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            <strong>{msg.sender}: </strong> {msg.text}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="flex space-x-2">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        //  className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <button
          type="submit"
          className="bg-blue-500 text-black py-0 px-4 rounded-md hover:bg-blue-600 transition"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default ChatBox;
