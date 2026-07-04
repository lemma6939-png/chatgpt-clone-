import { useState } from "react";
import { ChevronDown, Menu, MoreVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";

import styles from "./ChatHeader.module.css";

export default function ChatHeader({ toggleSidebar }) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={toggleSidebar}>
          <Menu size={20} />
        </button>

        <span>ChatGPT</span>
        <ChevronDown size={16} />
      </div>

      <div className={styles.right}>
        <div className={styles.avatar}>IT</div>

        <button
          className={styles.optionsBtn}
          onClick={() => setShowMenu(!showMenu)}
        >
          <MoreVertical size={20} />
        </button>
        {showMenu && (
          <div className={styles.dropdown}>
            <button className={styles.logoutBtn} onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
