import React, {useState} from 'react'
export default function Chatbot(){
  const [messages,setMessages]=useState([{id:1,from:'bot',text:'Hi — I am MindMirror assistant. How can I help today?'}])
  const [input,setInput]=useState('')
  function respond(q){
    const lower=q.toLowerCase()
    if(lower.includes('stress')) return "Try a short breathing exercise: inhale 4s, hold 2s, exhale 6s."
    if(lower.includes('anxiety')) return "Grounding: name 5 you see, 4 you can touch, 3 you hear."
    if(lower.includes('sad')) return "Writing what triggered it in your journal can help identify patterns."
    if(lower.includes('sleep')) return "Avoid screens 1 hour before bed; try consistent bedtime."
    return "Thanks for sharing. Would you like a calming exercise or a journaling prompt?"
  }
  function send(){
    if(!input.trim()) return
    const user = {id:Date.now(),from:'user',text:input}
    const bot = {id:Date.now()+1,from:'bot',text:respond(input)}
    setMessages(prev=>[...prev,user,bot]); setInput('')
  }
  return (
    <div>
      <h2>Chatbot</h2>
      <div className="chatbox">
        {messages.map(m=>(
          <div key={m.id} className={m.from==='user'?'bubble user':'bubble bot'}>{m.text}</div>
        ))}
      </div>
      <div className="compose">
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask something..." />
        <button onClick={send} className="btn">Send</button>
      </div>
    </div>
  )
}
