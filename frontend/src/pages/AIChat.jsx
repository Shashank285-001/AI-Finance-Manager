import Layout from "../components/layout/Layout"
import { getAIResponse } from "../api/ai"
import { useState, useRef, useEffect } from "react"

export default function AIChat(){
  const [msg, setMsg] = useState("")
  const [chat, setChat] = useState([
    {
      user: "AI",
      text: "Hi 👋 I'm your AI Finance Assistant. Ask me about budgets, savings, expenses, or investments."
    }
  ])
  const [typing, setTyping] = useState(false)

  const chatEndRef = useRef(null)

  useEffect(()=>{
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  },[chat, typing])




const send = async () => {
  if (!msg.trim()) return

  const userMsg = { user: "You", text: msg }

  setChat(prev => [...prev, userMsg])
  setMsg("")
  setTyping(true)

  try {

    const res = await getAIResponse()

    setChat(prev => [
      ...prev,
      { user: "AI", text: res.message }
    ])

  } catch (err) {

    setChat(prev => [
      ...prev,
      { user: "AI", text: "❌ AI failed" }
    ])

  }

  setTyping(false)
}

  return(
    <Layout>
      <h1 className="text-2xl font-bold mb-6">AI Assistant 🤖</h1>

      <div className="bg-gray-950 rounded-xl border border-gray-800 h-[75vh] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="p-4 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-black">
          <h2 className="font-semibold text-white">FinAI Assistant</h2>
          <p className="text-sm text-gray-400">Smart money decisions powered by AI</p>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">

          {chat.map((c, i)=>(
            <div 
              key={i} 
              className={`flex ${c.user === "You" ? "justify-end" : "justify-start"} animate-fadeIn`}
            >
              <div
                className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm shadow-md
                  ${c.user === "You"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-gray-800 text-gray-200 rounded-bl-none border border-gray-700"
                  }`}
              >
                <span className="block text-xs opacity-60 mb-1">{c.user}</span>
                {c.text}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {typing && (
            <div className="flex justify-start animate-fadeIn">
              <div className="bg-gray-800 border border-gray-700 px-4 py-3 rounded-2xl text-sm text-gray-300 flex items-center gap-2">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce delay-100">●</span>
                <span className="animate-bounce delay-200">●</span>
                <span className="ml-2 text-xs text-gray-400">AI is typing...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef}/>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-800 bg-gray-900 flex gap-3">
          <input
            value={msg}
            onChange={(e)=>setMsg(e.target.value)}
            onKeyDown={(e)=> e.key==="Enter" && send()}
            className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500 transition"
            placeholder="Ask AI about your finances..."
          />
          <button 
            onClick={send} 
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white font-semibold transition shadow-lg hover:shadow-blue-500/30"
          >
            Send
          </button>
        </div>

      </div>
    </Layout>
  )
  }
