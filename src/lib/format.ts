import { HTM_BY_DAY } from './constants'

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export const formatRupiah = (n: number) => rupiah.format(n)

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function todayISO(): string {
  const now = new Date()
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${mm}-${dd}`
}

export const formatDateLong = (iso: string) =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parseISODate(iso))

export const dayName = (iso: string) =>
  new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(parseISODate(iso))

export function getHtmByDate(iso: string): number {
  if (!iso) return HTM_BY_DAY[1]
  return HTM_BY_DAY[parseISODate(iso).getDay()]
}
