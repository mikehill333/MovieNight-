import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
    const [sessionId, setSessionId] = useState(localStorage.getItem("sessionId") || null);

    useEffect(() => {
        const fetchSessionId = async () => {
            if (!sessionId) {
                try {
                    const response = await axios.post("http://127.0.0.1:5000/api/get-session");
                    setSessionId(response.data.session_id);
                    localStorage.setItem("sessionId", response.data.session_id);
                } catch (error) {
                    console.error("Error fetching session ID:", error);
                }
            }
        };
        fetchSessionId();
    }, [sessionId]);

    return (
        <SessionContext.Provider value={sessionId}>
            {children /* All child components can now use sessionId */} 
        </SessionContext.Provider>
    );
};
