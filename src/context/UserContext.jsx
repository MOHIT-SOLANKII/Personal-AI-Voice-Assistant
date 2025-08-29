/* eslint-disable react/prop-types */
import { createContext, useState } from "react";
import run from "../gemini";

export const dataContext = createContext();


const UserContext = ({ children }) => {

    let [speaking, setSpeaking] = useState(false);
    let [prompt, setPrompt] = useState("Listening...");
    let [response, setResponse] = useState(false);

    function speak(text) {
        let text_speak = new SpeechSynthesisUtterance(text);
        text_speak.lang = "en-US";
        text_speak.rate = 1;
        text_speak.pitch = 1;
        text_speak.volume = 1;
        window.speechSynthesis.speak(text_speak);

    }

    const stopSpeaking = () => {
        // Stop the current speech synthesis
        speechSynthesis.cancel();
        
        // Reset states
        setResponse(false);
        setSpeaking(false);
        setPrompt('');
      };

    async function aiResponse(prompt) {
        let text = await run(prompt);
        let newText = text.split("*")&&text.split("**")&&text.replace("google","Mohit Solanki")&&text.replace("Google","Mohit Solanki")
        console.log('====================================');
        console.log(text);
        console.log('====================================');
        setPrompt(newText);
        speak(newText);
        setResponse(true);  
        setTimeout(() => {
            setSpeaking(true);
        },4000)
        
    }

    let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = new speechRecognition();
    // recognition.continuous = true;
    recognition.onresult=((e) => {
        let currentIndex = e.resultIndex;
        let transcript = e.results[currentIndex][0].transcript;
        console.log(transcript);
        setPrompt(transcript);
        aiResponse(transcript);
        
    })


    let value = {recognition,speaking,setSpeaking,prompt,setPrompt,response,setResponse,stopSpeaking}
  return (
    <div>
      <dataContext.Provider value={value}>{children}</dataContext.Provider>
    </div>
  );
};

export default UserContext;
