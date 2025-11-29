
// import React, { useState, useEffect } from "react";
// import io from "socket.io-client";
// import axios from "axios";

// const socket = io("http://localhost:5000");

// function App() {
//   const [messages, setMessages] = useState([]);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     // Load previous messages
//     axios.get("http://localhost:5000/messages").then((response) => {
//       setMessages(response.data);
//     });

//     // Receive new messages
//     socket.on("receiveMessage", (data) => {
//       setMessages((prev) => [...prev, data]);
//     });

//     return () => socket.off("receiveMessage");
//   }, []);

//   const sendMessage = () => {
//     const newMessage = { sender: "User", message };
//     socket.emit("sendMessage", newMessage);
//     setMessage("");
//   };

//   return (
//     <div>
//       <h1>Chat App</h1>
//       <div>
//         {messages.map((msg, index) => (
//           <p key={index}>
//             <strong>{msg.sender}: </strong> {msg.message}
//           </p>
//         ))}
//       </div>
//       <input
//         type="text"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//         placeholder="Type a message"
//       />
//       <button onClick={sendMessage}>Send</button>
//     </div>
//   );
// }

// export default App;


import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Chat from "./components/Chat";

// function App() {
//   const [user, setUser] = useState(localStorage.getItem("username"));

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={user ? <Chat user={user} /> : <Login setUser={setUser} />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


function App() {
  const [user, setUser] = useState(localStorage.getItem("user") || null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div>
      {user ? <Chat user={user} onLogout={handleLogout} /> : <Login setUser={setUser} />}
    </div>
  );
}

export default App;