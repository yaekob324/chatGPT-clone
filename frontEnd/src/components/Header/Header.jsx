import { ChevronDown } from 'lucide-react'
import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <button className={styles.modelButton} type="button" aria-label="Select model">
        <span>ChatGPT</span>
        <ChevronDown size={16} />
      </button>
      <button className={styles.avatar} type="button" aria-label="Open profile">
        AB
      </button>
    </header>
  )
}

export default Header
