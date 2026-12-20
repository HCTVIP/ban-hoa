export const PAGE_SIZE = 100
export const pageCount = (total: number) => Math.max(1, Math.ceil(total / PAGE_SIZE))
export const slicePage = <T,>(items: T[], page: number) => items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
