import { useMemo, useState } from 'react'
import {
  catalogData,
  filterGamesByName,
  gameIconUrl,
  groupGamesByCategory,
  type GameEntry,
} from '../data/games'
import styles from './HubPage.module.css'

function GameCard({ game }: { game: GameEntry }) {
  const isLive = game.status === 'live' && Boolean(game.href)

  const body = (
    <>
      <img
        className={styles.cardIcon}
        src={gameIconUrl(game.icon)}
        alt=""
        width={40}
        height={40}
        decoding="async"
      />
      <span className={styles.cardBody}>
        <span className={styles.cardName}>{game.name}</span>
        <span className={styles.cardDesc}>{game.description}</span>
        {!isLive && <span className={styles.soon}>Sắp ra mắt</span>}
      </span>
    </>
  )

  if (!isLive) {
    return (
      <div className={`${styles.card} ${styles.cardDisabled}`} aria-disabled="true">
        {body}
      </div>
    )
  }

  return (
    <a
      className={styles.card}
      href={game.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {body}
    </a>
  )
}

export function HubPage() {
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const matched = filterGamesByName(catalogData.games, query)
    return groupGamesByCategory(matched)
  }, [query])

  return (
    <div className={styles.page}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.scanlines} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.brand}>
            Game <span className={styles.brandAccent}>Hub</span>
          </h1>
          <label className={styles.searchLabel}>
            <span className={styles.srOnly}>Tìm kiếm game</span>
            <input
              className={styles.search}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm game…"
              autoComplete="off"
              enterKeyHint="search"
            />
          </label>
        </div>
      </header>

      <main className={styles.main}>
        {groups.length === 0 ? (
          <p className={styles.empty} role="status">
            Không tìm thấy game
          </p>
        ) : (
          groups.map((group, index) => (
            <section
              key={group.category.id}
              className={styles.category}
              aria-labelledby={`cat-${group.category.id}`}
            >
              <h2
                id={`cat-${group.category.id}`}
                className={styles.categoryTitle}
                style={{ animationDelay: `${0.05 + index * 0.06}s` }}
              >
                {group.category.name}
              </h2>
              <ul className={styles.cardGrid}>
                {group.games.map((game, gameIndex) => (
                  <li
                    key={game.id}
                    className={styles.cardItem}
                    style={{
                      animationDelay: `${0.08 + index * 0.06 + gameIndex * 0.04}s`,
                    }}
                  >
                    <GameCard game={game} />
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          © 2026 Made with ❤️ by nguyennhatquang2507.
        </p>
      </footer>
    </div>
  )
}
