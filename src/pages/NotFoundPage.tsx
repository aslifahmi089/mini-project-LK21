import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFoundPage() {
  return (
    <main className="mx-auto mt-24 max-w-md rounded-3xl bg-black/70 p-8 text-center">
      <Helmet>
        <title>404 — LK21</title>
      </Helmet>
      <p className="font-display text-7xl text-gold">404</p>
      <p className="mt-2 text-stone-300">Studio ini tidak ada. Balik ke lobi yuk.</p>
      <Link
        to="/"
        className="mt-5 inline-block rounded-full bg-gold px-5 py-2 font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Ke halaman pemesanan
      </Link>
    </main>
  )
}
