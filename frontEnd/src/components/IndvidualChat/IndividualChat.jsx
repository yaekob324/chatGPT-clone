import { Bot, Check, Copy, User } from 'lucide-react'
import { useState } from 'react'
import Markdown from 'react-markdown'
import styles from './IndividualChat.module.css'

function CodeBlock({ children, className }) {
  const [copied, setCopied] = useState(false)
  const code = String(children).replace(/\n$/, '')
  const language = className?.replace('language-', '') || 'code'

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Unable to copy code:', error)
    }
  }

  if (!className) {
    return <code className={styles.inlineCode}>{children}</code>
  }

  return (
    <div className={styles.codeBlock}>
      <div className={styles.codeHeader}>
        <span>{language}</span>
        <button className={styles.copyButton} type="button" onClick={copyCode}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre>
        <code className={className}>{code}</code>
      </pre>
    </div>
  )
}

function IndividualChat({ role, content }) {
  return (
    <article className={`${styles.message} ${styles[role]}`}>
      <div className={`${styles.avatar} ${styles[role]}`}>
        {role === 'user' ? <User size={18} /> : <Bot size={18} />}
      </div>

      <div className={styles.content}>
        <Markdown
          components={{
            h1: ({ children }) => <h1 className={styles.headingOne}>{children}</h1>,
            h2: ({ children }) => <h2 className={styles.headingTwo}>{children}</h2>,
            h3: ({ children }) => <h3 className={styles.headingThree}>{children}</h3>,
            blockquote: ({ children }) => (
              <blockquote className={styles.blockquote}>{children}</blockquote>
            ),
            code: CodeBlock,
          }}
        >
          {content}
        </Markdown>
      </div>
    </article>
  )
}

export default IndividualChat
