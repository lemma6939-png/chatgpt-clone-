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


