import { Helmet } from 'react-helmet-async'
import BookingPanel from '../components/BookingPanel'
import HistoryPanel from '../components/HistoryPanel'

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Helmet>
        <title>LK21 — Pemesanan Tiket Bioskop</title>
        <meta
          name="description"
          content="Cari film, pilih tanggal, dan pesan tiket bioskop dengan HTM otomatis sesuai hari."
        />
      </Helmet>

      <header className="text-center">
        <p className="font-display text-6xl tracking-widest text-gold drop-shadow sm:text-7xl">
          🎟 LK21
        </p>
        <p className="mt-1 text-stone-200">Nonton Film di LK21</p>
      </header>

      <main className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-start">
        <HistoryPanel />
        <BookingPanel />
      </main>
    </div>
  )
}
