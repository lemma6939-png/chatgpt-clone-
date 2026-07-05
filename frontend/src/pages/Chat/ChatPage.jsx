import { sendMessage } from "../../api/chatApi.js";
import { useState, useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

import Sidebar from "../../components/Sidebar/Sidebar";
import ChatHeader from "../../components/ChatHeader/ChatHeader";
import MessageList from "../../components/MessageList/MessageList";
import ChatInput from "../../components/ChatInput/ChatInput";

import ImagesPage from "../Images/ImagesPage";
import AppsPage from "../Apps/AppsPage";
import ResearchPage from "../Research/ResearchPage";
import CodexPage from "../Codex/CodexPage";
import ProjectsPage from "../Projects/ProjectsPage";

const API_BASE_URL = "https://chatgpt-clone-lemma.onrender.com/api";

export default function ChatPage() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  const [conversations, setConversations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activePanel, setActivePanel] = useState("chat");

  const [selectedImage, setSelectedImage] = useState(null);
  const [imageQuestion, setImageQuestion] = useState("");
  const [imageAnswer, setImageAnswer] = useState("");

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [conversations, isLoading]);

  const fetchConversations = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/chat/conversations`);

      if (response.data.success) {
        setConversations(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching conversations:", error.message);
    }
  };

  const handleNewChat = () => {
    setConversations([]);
    setActivePanel("chat");
  };

  const handleSelectConversation = (id) => {
    setActivePanel("chat");

    const selectedIndex = conversations.findIndex((chat) => chat.id === id);

    if (selectedIndex !== -1) {
      const selectedMessages = conversations.slice(selectedIndex);
      setConversations(selectedMessages);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleSendMessage = async (question) => {
    const tempUserMessage = {
      id: Date.now(),
      role: "user",
      content: question,
    };

    setConversations((prev) => [...prev, tempUserMessage]);
    setIsLoading(true);

    try {
      const response = await sendMessage(question);

      if (response.success) {
        const { userConversation, assistantConversation } = response.data;

        setConversations((prev) => {
          const filtered = prev.filter((msg) => msg.id !== tempUserMessage.id);
          return [...filtered, userConversation, assistantConversation];
        });
      }
    } catch (error) {
      console.error("Error posting conversation:", error);

      const errorConversation = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          error.response?.data?.message ||
          "There was an error generating a response.",
      };

      setConversations((prev) => [...prev, errorConversation]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageSubmit = () => {
    if (!selectedImage || !imageQuestion.trim()) return;

    setImageAnswer(
      `You asked: "${imageQuestion}".\n\nNext step: connect this to Gemini Vision API for real image analysis.`,
    );

    setImageQuestion("");
  };

  return (
    <div className="app">
      <Sidebar
        handleNewChat={handleNewChat}
        conversations={conversations}
        handleSelectConversation={handleSelectConversation}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        setActivePanel={setActivePanel}
      />

      <main className="chat">
        <ChatHeader toggleSidebar={toggleSidebar} />

        {activePanel === "chat" && (
          <>
            <MessageList
              conversations={conversations}
              isLoading={isLoading}
              messagesEndRef={messagesEndRef}
            />

            <ChatInput
              handleSendMessage={handleSendMessage}
              isLoading={isLoading}
            />
          </>
        )}

        {activePanel === "images" && (
          <ImagesPage
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            imageQuestion={imageQuestion}
            setImageQuestion={setImageQuestion}
            imageAnswer={imageAnswer}
            handleImageSubmit={handleImageSubmit}
          />
        )}

{activePanel === "apps" && <AppsPage />}
        {activePanel === "research" && <ResearchPage />}
        {activePanel === "codex" && <CodexPage />}
        {activePanel === "projects" && <ProjectsPage />}
      </main>
    </div>
  );
}
