// import './App.css'

// import { CiMicrophoneOn } from 'react-icons/ci'
// import { useContext } from 'react'
// import { dataContext } from './context/UserContext'
// import speakImg from './assets/speak.gif'
// import responseImg from './assets/aiVoice.gif'

// const App = () => {
//   let { recognition,speaking,setSpeaking,prompt,setPrompt,response,setResponse } = useContext(dataContext);
  
//   return (
//     <div className='main'>
//       {/* <img src={va} width={400} alt="Angela" id='angela' /> */}
//       <span>I'am Adam , Your Advanced Virtual Assisstant</span>
//       {!speaking ?
//         <button onClick={() => {
//           setPrompt("Listening...")
//           setSpeaking(true);
//           setResponse(false);
//         recognition.start();
//         }}>Ask Adam <CiMicrophoneOn /></button> : 
//         <div className='response'>
//           {!response ? <img src={speakImg} alt="" id='speak' /> : <img src={responseImg} alt="" id='aigif' /> }
          
//           <p>{prompt}</p>
//         </div>
//        }
      
//     </div>
//   )
// }

// export default App

import './App.css'
import { CiMicrophoneOn, CiStop1 } from 'react-icons/ci'
import { useContext } from 'react'
import { dataContext } from './context/UserContext'
import speakImg from './assets/speak.gif'
import responseImg from './assets/aiVoice.gif'

const App = () => {
  let { 
    recognition, 
    speaking, 
    setSpeaking, 
    prompt, 
    setPrompt, 
    response, 
    setResponse,
    stopSpeaking // Assuming you'll add this method to your context
  } = useContext(dataContext);
  
  return (
    <div className='main'>
      <span>I'am Adam , Your Advanced Virtual Assisstant</span>
      {!speaking ?
        <button onClick={() => {
          setPrompt("Listening...")
          setSpeaking(true);
          setResponse(false);
          recognition.start();
        }}>Ask Adam <CiMicrophoneOn /></button> : 
        <div className='response'>
          {!response ? <img src={speakImg} alt="" id='speak' /> : 
            <div className='response-container'>
              <img src={responseImg} alt="" id='aigif' />
              {response && (
                <button 
                  onClick={stopSpeaking} 
                  className='stop-speaking-btn'
                >
                <CiStop1 />
                </button>
              )}
            </div>
          }
          
          <p>{prompt}</p>
        </div>
       }
      
    </div>
  )
}

export default App