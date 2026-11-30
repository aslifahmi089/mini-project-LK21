import BookingForm from './BookingForm'
import MovieSearch from './MovieSearch'
import SelectedMovie from './SelectedMovie'

export default function BookingPanel() {
  return (
    <section
      aria-labelledby="judul-input"
      className="space-y-5 rounded-3xl border border-white/10 bg-black/60 p-5 shadow-2xl backdrop-blur-md"
    >
      <h2 id="judul-input" className="font-display text-3xl tracking-wide">
        Pesan Tiket
      </h2>
      <MovieSearch />
      <SelectedMovie />
      <BookingForm />
    </section>
  )
}
