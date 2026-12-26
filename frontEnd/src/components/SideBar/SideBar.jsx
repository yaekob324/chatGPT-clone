import {
  Code2,
  FolderKanban,
  Image as ImageIcon,
  LayoutGrid,
  MessageSquare,
  Microscope,
  PanelLeftClose,
  Search,
} from 'lucide-react'
import { useState } from 'react'
import SearchChats from '../SearchChats/SearchChats'
import styles from './SideBar.module.css'

const navigationItems = [
  { label: 'New chat', Icon: MessageSquare },
  { label: 'Search chats', Icon: Search },
  { label: 'Images', Icon: ImageIcon },
  { label: 'Apps', Icon: LayoutGrid },
  { label: 'Deep research', Icon: Microscope },
  { label: 'Codex', Icon: Code2 },
  { label: 'Projects', Icon: FolderKanban },
]

function SideBar({ conversation }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <aside className={styles.sidebar}>
      <header className={styles.header}>
        <button className={styles.iconButton} type="button" aria-label="Close sidebar">
          <PanelLeftClose size={20} />
        </button>
        <button className={styles.iconButton} type="button" aria-label="New chat">
          <MessageSquare size={20} />
        </button>
      </header>

      <nav className={styles.nav} aria-label="Main navigation">
        {navigationItems.map(({ label, Icon }) => (
          <button
            className={styles.item}
            type="button"
            key={label}
            onClick={() => label === 'Search chats' && setIsSearchOpen(true)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      {isSearchOpen && (
        <SearchChats
          conversation={conversation}
          onClose={() => setIsSearchOpen(false)}
        />
      )}
    </aside>
  )
}

export default SideBar
