import { ArrowUp, LoaderCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import styles from './ChatComposer.module.css'

function ChatComposer({ isSending, error, onSend }) {
  const [question, setQuestion] = useState('')
  const textareaRef = useRef(null)
  const formRef = useRef(null)
  const canSend = question.trim().length > 0 && !isSending

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    textarea.style.height = 'auto'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`
  }, [question])

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmedQuestion = question.trim()
    if (!trimmedQuestion || isSending) return

    const sent = await onSend(trimmedQuestion)
    if (sent) setQuestion('')
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      formRef.current?.requestSubmit()
    }
  }

  return (
    <div className={styles.composerArea}>
      <form ref={formRef} className={styles.composer} onSubmit={handleSubmit}>
        <textarea
          ref={textareaRef}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything"
          aria-label="Ask anything"
          rows={1}
          disabled={isSending}
        />
        <button
          className={styles.sendButton}
          type="submit"
          aria-label={isSending ? 'Sending message' : 'Send message'}
          disabled={!canSend}
        >
          {isSending ? (
            <LoaderCircle className={styles.spinner} size={18} aria-hidden="true" />
          ) : (
            <ArrowUp size={18} strokeWidth={2.5} aria-hidden="true" />
          )}
        </button>
      </form>
      {error ? (
        <p className={styles.error} role="alert">{error}</p>
      ) : (
        <p className={styles.disclaimer}>AI can make mistakes. Check important info.</p>
      )}
    </div>
  )
}

export default ChatComposer
