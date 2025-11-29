// import React, { useState, useEffect } from "react";
// import io from "socket.io-client";
// import axios from "axios";

// const socket = io("http://localhost:5000");

// function Chat({ user }) {
//   const [users, setUsers] = useState([]);
//   const [messages, setMessages] = useState([]);
//   const [receiver, setReceiver] = useState(null);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/auth/users").then((res) => setUsers(res.data));

//     socket.on("receiveMessage", (data) => {
//       setMessages((prev) => [...prev, data]);
//     });

//     return () => socket.off("receiveMessage");
//   }, []);

//   const fetchMessages = async (receiver) => {
//     setReceiver(receiver);
//     const res = await axios.get(`http://localhost:5000/api/chat/messages/${user}/${receiver}`);
//     setMessages(res.data);
//   };

//   const sendMessage = () => {
//     const newMessage = { sender: user, receiver, message };
//     socket.emit("sendMessage", newMessage);
//     setMessages((prev) => [...prev, newMessage]);
//     setMessage("");
//   };

//   return (
//     <div className="chat-container">
//       <div className="sidebar">
//         {users.map((u) => (
//           <div key={u.username} onClick={() => fetchMessages(u.username)}>
//             {u.username}
//           </div>
//         ))}
//       </div>

//       <div className="chat-box">
//         <h3>Chat with {receiver}</h3>
//         <div className="messages">
//           {messages.map((msg, index) => (
//             <p key={index} className={msg.sender === user ? "sent" : "received"}>
//               <strong>{msg.sender}:</strong> {msg.message}
//             </p>
//           ))}
//         </div>

//         <div className="input-box">
//           <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
//           <button onClick={sendMessage}>Send</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Chat;



// import React, { useState, useEffect } from "react";
// import io from "socket.io-client";
// import axios from "axios";

// const socket = io("http://localhost:5000");

// function Chat({ user }) {
//   const [users, setUsers] = useState([]); // List of all users
//   const [messages, setMessages] = useState([]); // Chat messages
//   const [receiver, setReceiver] = useState(null); // Selected chat user
//   const [message, setMessage] = useState(""); // Input message

//   // Fetch users and listen for messages
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/auth/users")
//       .then((res) => setUsers(res.data.filter((u) => u.username !== user))); // Exclude logged-in user

//     socket.on("receiveMessage", (data) => {
//       if (data.sender === receiver || data.receiver === receiver) {
//         setMessages((prev) => [...prev, data]);
//       }
//     });

//     return () => socket.off("receiveMessage");
//   }, [receiver, user]);

//   // Fetch messages when selecting a user
//   const fetchMessages = async (selectedReceiver) => {
//     setReceiver(selectedReceiver);
//     const res = await axios.get(`http://localhost:5000/api/chat/messages/${user}/${selectedReceiver}`);
//     setMessages(res.data);
//   };

//   // Send message function
//   const sendMessage = () => {
//     if (!receiver || !message.trim()) return;

//     const newMessage = { sender: user, receiver, message };
//     socket.emit("sendMessage", newMessage);
//     setMessages((prev) => [...prev, newMessage]); // Update UI immediately
//     setMessage("");
//   };

//   return (
//     <div className="chat-container">
//       {/* Sidebar for users */}
//       <div className="sidebar">
//         <h3>Users</h3>
//         {users.map((u) => (
//           <div key={u.username} onClick={() => fetchMessages(u.username)} className="user-item">
//             {u.username}
//           </div>
//         ))}
//       </div>

//       {/* Chat Box */}
//       <div className="chat-box">
//         {receiver ? (
//           <>
//             <h3>Chat with {receiver}</h3>
//             <div className="messages">
//               {messages.map((msg, index) => (
//                 <p key={index} className={msg.sender === user ? "sent" : "received"}>
//                   <strong>{msg.sender === user ? "You" : msg.sender}:</strong> {msg.message}
//                 </p>
//               ))}
//             </div>
//             <div className="input-box">
//               <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
//               <button onClick={sendMessage}>Send</button>
//             </div>
//           </>
//         ) : (
//           <h3>Select a user to chat</h3>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Chat;

//final code last

// import React, { useState, useEffect } from "react";
// import io from "socket.io-client";
// import axios from "axios";

// const socket = io("http://localhost:5000");

// function Chat({ user, onLogout }) {
//   const [users, setUsers] = useState([]);
//   const [messages, setMessages] = useState([]);
//   const [receiver, setReceiver] = useState(null);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/auth/users")
//       .then((res) => setUsers(res.data.filter((u) => u.username !== user)));

//     socket.on("connect", () => console.log("✅ Connected to socket.io server"));
//     socket.on("disconnect", () => console.log("❌ Disconnected from server"));

//     // Ensure only one event listener is attached
//     socket.off("receiveMessage"); 
//     socket.on("receiveMessage", (data) => {
//       console.log("📩 New message received:", data);
      
//       // Only add the message if it's not already in the state
//       setMessages((prev) => {
//         if (!prev.find(msg => msg.sender === data.sender && msg.message === data.message)) {
//           return [...prev, data];
//         }
//         return prev;
//       });
//     });

//     return () => {
//       socket.off("receiveMessage");
//       socket.off("connect");
//       socket.off("disconnect");
//     };
//   }, [user]);

//   const fetchMessages = async (selectedReceiver) => {
//     setReceiver(selectedReceiver);
//     try {
//       const res = await axios.get(`http://localhost:5000/api/chat/messages/${user}/${selectedReceiver}`);
//       setMessages(res.data);
//     } catch (error) {
//       console.error("Error fetching messages:", error);
//     }
//   };

//   const sendMessage = () => {
//     if (!receiver || !message.trim()) return;

//     const newMessage = { sender: user, receiver, message };
    
//     // Send message to server (Server will broadcast it back)
//     socket.emit("sendMessage", newMessage);

//     setMessage(""); // Clear input
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     onLogout();
//   };

//   return (
//     <div className="chat-container">
//       <button className="logout-btn" onClick={handleLogout}>Logout</button>

//       <div className="sidebar">
//         <h3>Users</h3>
//         {users.map((u) => (
//           <div key={u.username} onClick={() => fetchMessages(u.username)} className="user-item">
//             {u.username}
//           </div>
//         ))}
//       </div>

//       <div className="chat-box">
//         {receiver ? (
//           <>
//             <h3>Chat with {receiver}</h3>
//             <div className="messages">
//               {messages.map((msg, index) => (
//                 <p key={index} className={msg.sender === user ? "sent" : "received"}>
//                   <strong>{msg.sender === user ? "You" : msg.sender}:</strong> {msg.message}
//                 </p>
//               ))}
//             </div>
//             <div className="input-box">
//               <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
//               <button onClick={sendMessage}>Send</button>
//             </div>
//           </>
//         ) : (
//           <h3>Select a user to chat</h3>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Chat;





import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

function Chat({ user, onLogout }) {
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [receiver, setReceiver] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/auth/users")
      .then((res) => setUsers(res.data.filter((u) => u.username !== user)));

    socket.on("connect", () => console.log("✅ Connected to socket.io server"));
    socket.on("disconnect", () => console.log("❌ Disconnected from server"));

    socket.off("receiveMessage"); 
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => {
        if (!prev.find(msg => msg.sender === data.sender && msg.message === data.message)) {
          return [...prev, data];
        }
        return prev;
      });
    });

    return () => {
      socket.off("receiveMessage");
      socket.off("connect");
      socket.off("disconnect");
    };
  }, [user]);

  const fetchMessages = async (selectedReceiver) => {
    setReceiver(selectedReceiver);
    try {
      const res = await axios.get(`http://localhost:5000/api/chat/messages/${user}/${selectedReceiver}`);
      setMessages(res.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const sendMessage = () => {
    if (!receiver || !message.trim()) return;
  
    const newMessage = { 
      sender: user, 
      receiver, 
      message, 
      timestamp: new Date().toISOString()  // Add timestamp
    };
  
    socket.emit("sendMessage", newMessage);
    setMessage("");
  };
  

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: true 
    }).format(date);
  };
  

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

  const [username, setUsername] = useState("");

useEffect(() => {
  const storedUser = localStorage.getItem("user"); // Assuming username is stored as "username"
  if (storedUser) {
    setUsername(storedUser);
  }
}, []);


  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-1/4 bg-white shadow-lg p-4 border-r">
        <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">{username || "User"}</h3>
        <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600">
            Logout
          </button>
        </div>
        <div className="mt-4 space-y-2">
          {users.map((u) => (
            <div 
              key={u.username} 
              onClick={() => fetchMessages(u.username)} 
              className={`p-2 rounded-md cursor-pointer text-gray-700 hover:bg-blue-100 ${
                receiver === u.username ? "bg-blue-500 text-white" : ""
              }`}
            >
              {u.username}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Section */}
      <div className="w-3/4 flex flex-col h-screen">
        {receiver ? (
          <>
            {/* Chat Header */}
            <div className="bg-blue-500 text-white p-4 shadow-md">
              <h3 className="text-lg font-semibold">Chat with {receiver}</h3>
            </div>

            {/* Messages Box */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-200">
  {messages.map((msg, index) => (
    <div 
      key={index} 
      className={`p-2 max-w-xs break-words rounded-lg ${
        msg.sender === user 
          ? "ml-auto bg-blue-500 text-white text-right" 
          : "bg-white shadow-md"
      }`}
    >
      <strong>{msg.sender === user ? "You" : msg.sender}:</strong> {msg.message}
      <div className="text-xs text-gray-500 mt-1">{formatTime(msg.timestamp)}</div>
    </div>
  ))}
</div>


            {/* Message Input */}
            <div className="p-4 bg-white flex items-center border-t">
              <input 
                type="text" 
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                placeholder="Type a message..." 
                className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button 
                onClick={sendMessage} 
                className="ml-3 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
              >
                Send
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex justify-center items-center text-gray-500">
            Select a user to chat
          </div>
        )}
      </div>
    </div>
  );
}

export default Chat;
