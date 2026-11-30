import { useSelector } from 'react-redux'
import type { RootState } from './store'
import History from './components/History'
import BookingForm from './components/BookingForm'

function App() {
  const bookings = useSelector((state: RootState) => state.bookings.list)

  const adaRiwayat = bookings.length > 0

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-8 border-b-2 border-gray-950 pb-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h1 className="text-6xl leading-none font-black tracking-[-0.08em] text-gray-950 sm:text-7xl">
            LK21
          </h1>
        </div>
      </header>

      <div className={adaRiwayat ? 'grid gap-4 md:grid-cols-2' : 'mx-auto max-w-md'}>
        <History />

        <BookingForm />
      </div>
    </div>
  )
}

export default App
