import { categories } from './models'

export const filters = [{ key: 'all', label: 'All' }, ...categories] as const
export type Filter = typeof filters[number]

export function readFilter(search: string): Filter {
  const values = new URLSearchParams(search).getAll('category')
  return values.length === 1
    ? filters.find(filter => filter.key === values[0]) ?? filters[0]
    : filters[0]
}

export function listUrl(home: boolean, filter: Filter) {
  const path = home ? '/' : '/projects'
  return filter.key === 'all' ? path : `${path}?category=${filter.key}`
}
