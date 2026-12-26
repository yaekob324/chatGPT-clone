import './App.css'
import Header from './components/Header/Header'
import SideBar from './components/SideBar/SideBar'
import MessageList from './components/MessageList/MessageList'
import ChatComposer from './components/ChatComposer/ChatComposer'
import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {
  const [conversation, setConversation] = useState([])
  const [isSending, setIsSending] = useState(false)
  const [sendError, setSendError] = useState('')

  async function fetchconversation() {
    try {
      const result = await axios.get(`${API_URL}/api/chat/conversation`)
      setConversation(result.data.data)
    } catch (error) {
      console.error('Error fetching conversation:', error)
    }
  }

  useEffect(() => {
    fetchconversation()
  }, [])

  async function sendQuestion(question) {
    setIsSending(true)
    setSendError('')

    try {
      const result = await axios.post(`${API_URL}/api/chat/conversation`, {
        question,
      })
      const { user, assistant } = result.data.data
      setConversation((current) => [
        ...current,
        { id: user.id, CONTENT: user.content, role: user.role },
        { id: assistant.id, CONTENT: assistant.content, role: assistant.role },
      ])
      return true
    } catch (error) {
      console.error('Error sending question:', error)
      setSendError(
        error.response?.data?.message || 'Your message could not be sent. Try again.',
      )
      return false
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="app">
      <SideBar conversation={conversation} />

      <main className="main">
        <Header />
        <MessageList conversation={conversation} isLoading={isSending} />
        <ChatComposer
          isSending={isSending}
          error={sendError}
          onSend={sendQuestion}
        />
      </main>
    </div>
  )
}

export default App