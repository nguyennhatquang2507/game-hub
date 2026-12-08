import catalog from './games.json'

export type GameStatus = 'live' | 'coming-soon'

export type GameCategory = {
  id: string
  name: string
  order: number
}

export type GameEntry = {
  id: string
  name: string
  categoryId: string
  status: GameStatus
  description: string
  icon: string
  href?: string
}

export type CatalogData = {
  categories: GameCategory[]
  games: GameEntry[]
}

export type CategoryGroup = {
  category: GameCategory
  games: GameEntry[]
}

export const catalogData = catalog as CatalogData

/** Resolve icon path with Vite base (dev `/` · prod `/game-hub/`). */
export function gameIconUrl(icon: string): string {
  const base = import.meta.env.BASE_URL
  const normalized = icon.replace(/^\//, '')
  return `${base}${normalized}`
}

/** Normalize Vietnamese for case-insensitive search without diacritics. */
export function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
}

export function filterGamesByName(
  games: GameEntry[],
  query: string,
): GameEntry[] {
  const needle = normalizeSearch(query)
  if (!needle) return games
  return games.filter((game) => normalizeSearch(game.name).includes(needle))
}

export function groupGamesByCategory(
  games: GameEntry[],
  categories: GameCategory[] = catalogData.categories,
): CategoryGroup[] {
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order)

  return sortedCategories
    .map((category) => ({
      category,
      games: games.filter((game) => game.categoryId === category.id),
    }))
    .filter((group) => group.games.length > 0)
}
