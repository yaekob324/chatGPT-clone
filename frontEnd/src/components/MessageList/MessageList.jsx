
import { Bot } from 'lucide-react'
import styles from './MessageList.module.css'
import IndividualChat from '../IndvidualChat/IndividualChat'

function MessageList({ conversation, isLoading }) {
  return (
    <section className={styles.messageList}>
      {conversation.length === 0 && !isLoading ? (
        <div className={styles.emptyState}>
          <p>What are you working on?</p>
        </div>
      ) : conversation.map((chat) => (
        <IndividualChat key={chat.id} role={chat.role} content={chat.CONTENT} />
      ))}
      {isLoading && (
        <div className={styles.typingIndicator} role="status">
          <span className={styles.botIcon}>
            <Bot size={18} aria-hidden="true" />
          </span>
          <span>Thinking</span>
          <span className={styles.typingDots} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </div>
      )}
    </section>
  )
}

export default MessageList