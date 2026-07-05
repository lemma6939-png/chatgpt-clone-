
import axios from "axios";
// without axios frontend cannot easily communicate with backend. helps frontend send request(get,post,put,delete) to Backend apis.

const API_BASE_URL = "https://chatgpt-clone-lemma.onrender.com/api";

export const sendMessage = async (question) => {
  //Creates a reusable async function named:sendMessage It accepts:question as parameter
  const response = await axios.post(
    `${API_BASE_URL}/chat/conversations`,
    //express backend endpoint
    {
      question,
    },
  );

  return response.data; //Axios returns a huge response object(data,
//   status,
//   headers,
//   config,).So this returns only backend response data.
};


export const getConversations = async () => {
  // fetch previous conversations from backend.
  const response = await axios.get(`${API_BASE_URL}/chat/conversations`); //Backend returns conversation history from database

  return response.data;
};

// This file is acting like a frontend API service layer.

// Its job is:

// help your React frontend communicate with your Express backend.