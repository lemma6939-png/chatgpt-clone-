import { useState } from "react";
import {
  MessageSquare,
  Search,
  Image as ImageIcon,
  LayoutGrid,
  Microscope,
  Code2,
  FolderKanban,
  PanelLeftClose,
} from "lucide-react";
import styles from "./Sidebar.module.css";

export default function Sidebar({
  handleNewChat,
  conversations,
  handleSelectConversation,
  isSidebarOpen,
  toggleSidebar,
  setActivePanel,
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const filteredConversations = conversations?.filter((chat) =>
    chat.content?.toLowerCase().includes(searchText.toLowerCase()),
  );

  const goToChat = () => {
    setActivePanel("chat");
    handleNewChat();
  };

  return (
    <aside
      className={`${styles.sidebar} ${!isSidebarOpen ? styles.collapsed : ""}`}
    >
      <div className={styles.header}>
        <div className={styles.logo}>
          <button className={styles.iconBtn} onClick={toggleSidebar}>
            <PanelLeftClose size={20} />
          </button>
        </div>

        <button
          className={styles.iconBtn}
          onClick={() => setActivePanel("chat")}
        >
          <MessageSquare size={20} />
        </button>
      </div>

      <nav className={styles.nav}>
        <button
          type="button"
          className={`${styles.item} ${styles.active}`}
          onClick={goToChat}
        >
          <MessageSquare size={18} />
          <span>New chat</span>
        </button>

        <button
          type="button"
          className={styles.item}
          onClick={() => setIsSearchOpen(!isSearchOpen)}
        >
          <Search size={18} />
          <span>Search chats</span>
        </button>

        <button
          type="button"
          className={styles.item}
          onClick={() => setActivePanel("images")}
        >
          <ImageIcon size={18} />
          <span>Images</span>
        </button>

        <button
          type="button"
          className={styles.item}
          onClick={() => setActivePanel("apps")}
        >
          <LayoutGrid size={18} />
          <span>Apps</span>
        </button>

        <button
          type="button"
          className={styles.item}
          onClick={() => setActivePanel("research")}
        >
          <Microscope size={18} />
          <span>Deep research</span>
        </button>

        <button
          type="button"
          className={styles.item}
          onClick={() => setActivePanel("codex")}
        >
          <Code2 size={18} />
          <span>Codex</span>
        </button>

        <button
          type="button"
          className={styles.item}
          onClick={() => setActivePanel("projects")}
        >
          <FolderKanban size={18} />
          <span>Projects</span>
        </button>
      </nav>

      <div className={styles.history}>
        {isSearchOpen && (
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search chats..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        )}

        <h4 className={styles.historyTitle}>Recent Chats</h4>

        {conversations?.length > 0 ? (
          filteredConversations
            ?.slice(-10)
            .reverse()
            .map((chat) => (
              <button
                type="button"
                key={chat.id}
                className={styles.historyItem}
                onClick={() => {
                  setActivePanel("chat");
                  handleSelectConversation(chat.id);
                }}
              >
                {chat.content?.slice(0, 30) || "New conversation"}
              </button>
            ))
        ) : (
          <p className={styles.emptyHistory}>No conversations yet</p>
        )}
      </div>
    </aside>
  );
}
