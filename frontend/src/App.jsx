import { Routes, Route, Navigate } from "react-router-dom";

import ChatPage from "./pages/Chat/ChatPage";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/chat" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/chat" element={<ChatPage />} />
    </Routes>
  );
}

export default App;

// import { sendMessage } from "./api/chatApi.js";
// import { useState, useEffect, useRef } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import axios from "axios";

// import Sidebar from "./components/Sidebar/Sidebar";
// import ChatHeader from "./components/ChatHeader/ChatHeader";
// import MessageList from "./components/MessageList/MessageList";
// import ChatInput from "./components/ChatInput/ChatInput";

// import Login from "./pages/Login/Login";
// import Register from "./pages/Register/Register";

// import "./App.css";

// const API_BASE_URL = "http://localhost:3000/api";

// function ChatPage() {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     return <Navigate to="/login" />;
//   }

//   const [conversations, setConversations] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const [activePanel, setActivePanel] = useState("chat");
//   const messagesEndRef = useRef(null);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [imageQuestion, setImageQuestion] = useState("");
//   const [imageAnswer, setImageAnswer] = useState("");

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({
//       behavior: "smooth",
//     });
//   };

//   useEffect(() => {
//     fetchConversations();
//   }, []);

//   useEffect(() => {
//     scrollToBottom();
//   }, [conversations, isLoading]);

//   const fetchConversations = async () => {
//     try {
//       const response = await axios.get(`${API_BASE_URL}/chat/conversations`);

//       if (response.data.success) {
//         setConversations(response.data.data);
//       }
//     } catch (error) {
//       console.error("Error fetching conversations:", error.message);
//     }
//   };

//   const handleNewChat = () => {
//     setConversations([]);
//   };

//   const handleSelectConversation = (id) => {
//     const selectedIndex = conversations.findIndex((chat) => chat.id === id);

//     if (selectedIndex !== -1) {
//       const selectedMessages = conversations.slice(selectedIndex);
//       setConversations(selectedMessages);
//     }
//   };

//   const toggleSidebar = () => {
//     setIsSidebarOpen((prev) => !prev);
//   };

//   const handleSendMessage = async (question) => {
//     const tempUserMessage = {
//       id: Date.now(),
//       role: "user",
//       content: question,
//     };

//     setConversations((prev) => [...prev, tempUserMessage]);
//     setIsLoading(true);

//     try {
//       const response = await sendMessage(question);

//       if (response.success) {
//         const { userConversation, assistantConversation } = response.data;

//         setConversations((prev) => {
//           const filtered = prev.filter((msg) => msg.id !== tempUserMessage.id);
//           return [...filtered, userConversation, assistantConversation];
//         });
//       }
//     } catch (error) {
//       console.error("Error posting conversation:", error);

//       const errorConversation = {
//         id: Date.now() + 1,
//         role: "assistant",
//         content:
//           error.response?.data?.message ||
//           "There was an error generating a response.",
//       };

//       setConversations((prev) => [...prev, errorConversation]);
//     } finally {
//       setIsLoading(false);
//     }

//   };
//  const handleImageSubmit = () => {
//    if (!selectedImage || !imageQuestion.trim()) return;

//    setImageAnswer(
//      `You asked: "${imageQuestion}".\n\nNext step: connect this to Gemini Vision API for real image analysis.`,
//    );

//    setImageQuestion("");
//  };

//   return (
//     <div className="app">
//       <Sidebar
//         handleNewChat={handleNewChat}
//         conversations={conversations}
//         handleSelectConversation={handleSelectConversation}
//         isSidebarOpen={isSidebarOpen}
//         toggleSidebar={toggleSidebar}
//         setActivePanel={setActivePanel}
//       />

//       <main className="chat">
//         <ChatHeader toggleSidebar={toggleSidebar} />

//         {activePanel === "chat" && (
//           <>
//             <MessageList
//               conversations={conversations}
//               isLoading={isLoading}
//               messagesEndRef={messagesEndRef}
//             />

//             <ChatInput
//               handleSendMessage={handleSendMessage}
//               isLoading={isLoading}
//             />
//           </>
//         )}

//         {activePanel === "images" && (
//           <div className="image-panel">
//             <h2>Image Analysis</h2>
//             <p>Upload an image and ask a question about it.</p>

//             <input
//               type="file"
//               accept="image/*"
//               onChange={(e) => {
//                 const file = e.target.files[0];
//                 if (file) {
//                   setSelectedImage(URL.createObjectURL(file));
//                 }
//               }}
//             />

//             {selectedImage && (
//               <img
//                 src={selectedImage}
//                 alt="Preview"
//                 className="image-preview"
//               />
//             )}

//             <textarea
//               placeholder="Ask something about this image..."
//               value={imageQuestion}
//               onChange={(e) => setImageQuestion(e.target.value)}
//             />

//             <button
//               disabled={!selectedImage || !imageQuestion.trim()}
//               onClick={handleImageSubmit}
//             >
//               Analyze Image
//             </button>
//           </div>
//         )}
//         {imageAnswer && (
//           <div className="image-answer">
//             <h3>AI Response</h3>
//             <p>{imageAnswer}</p>
//           </div>
//         )}

//         {activePanel === "apps" && (
//           <div className="panel">
//             <h2>Apps</h2>
//             <p>App tools workspace.</p>
//           </div>
//         )}

//         {activePanel === "research" && (
//           <div className="panel">
//             <h2>Deep Research</h2>
//             <p>Research workspace for deeper answers.</p>
//           </div>
//         )}

//         {activePanel === "codex" && (
//           <div className="panel">
//             <h2>Codex</h2>
//             <p>Code assistant workspace.</p>
//           </div>
//         )}

//         {activePanel === "projects" && (
//           <div className="panel">
//             <h2>Projects</h2>
//             <p>Project workspace.</p>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Navigate to="/chat" />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/chat" element={<ChatPage />} />
//     </Routes>
//   );
// }

// export default App;
