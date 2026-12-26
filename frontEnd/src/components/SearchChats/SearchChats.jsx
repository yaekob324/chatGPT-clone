import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import styles from './SearchChats.module.css'

function SearchChats({ conversation, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) {
      return []
    }

    return conversation.filter((chat) =>
      String(chat.CONTENT ?? '').toLowerCase().includes(normalizedQuery),
    )
  }, [conversation, query])

  return (
    <section className={styles.searchPanel} aria-label="Search chats">
      <div className={styles.inputWrapper}>
        <Search size={16} aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search chats"
          aria-label="Search chats"
        />
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close chat search"
        >
          <X size={16} />
        </button>
      </div>

      {query.trim() && (
        <div className={styles.results} aria-live="polite">
          {results.length > 0 ? (
            results.map((chat, index) => (
              <div className={styles.result} key={chat.id ?? `${chat.CONTENT}-${index}`}>
                <span>{chat.CONTENT}</span>
              </div>
            ))
          ) : (
            <p className={styles.emptyState}>No matching chats</p>
          )}
        </div>
      )}
    </section>
  )
}

export default SearchChats
