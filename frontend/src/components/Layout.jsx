import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./Layout.module.css";

function temaInitiala() {
  const salvata = document.documentElement.dataset.theme;
  if (salvata === "dark" || salvata === "light") return salvata;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tema, setTema] = useState(temaInitiala);

  function handleTema() {
    const noua = tema === "dark" ? "light" : "dark";
    setTema(noua);
    document.documentElement.dataset.theme = noua;
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <span className={styles.logo}>Pepinieră Bonsai</span>

          <div className={styles.controls}>
            <nav className={styles.nav} data-testid="nav">
              {user && (
                <NavLink to="/" end className={navClass}>
                  Task-uri
                </NavLink>
              )}
              <NavLink to="/despre" className={navClass}>
                Despre
              </NavLink>

              {user ? (
                <>
                  <span className={styles.user}>{user.nume}</span>
                  <button
                    type="button"
                    className={styles.logout}
                    onClick={handleLogout}
                    data-testid="logout"
                  >
                    Ieșire
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={navClass}>
                    Autentificare
                  </NavLink>
                  <NavLink to="/register" className={navClass}>
                    Cont nou
                  </NavLink>
                </>
              )}
            </nav>

            <button
              type="button"
              className={styles.themeBtn}
              onClick={handleTema}
              aria-pressed={tema === "dark"}
            >
              {tema === "dark" ? "Mod luminos" : "Mod întunecat"}
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>Proiect Tehnologii Web</footer>
    </div>
  );
}