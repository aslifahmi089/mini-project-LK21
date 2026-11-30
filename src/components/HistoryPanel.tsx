import { useEffect } from 'react'
import { formatDateLong, formatRupiah } from '../lib/format'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { removeEntry, selectDayGroups } from '../store/bookingSlice'
import { useDraftStore } from '../store/useDraftStore'
import Poster from './Poster'
import { Perforation, TicketStub } from './TicketStub'

export default function HistoryPanel() {
  const dispatch = useAppDispatch()
  const groups = useAppSelector(selectDayGroups)
  const lastAddedId = useDraftStore((s) => s.lastAddedId)
  const setLastAddedId = useDraftStore((s) => s.setLastAddedId)

  useEffect(() => {
    if (!lastAddedId) return
    const t = setTimeout(() => setLastAddedId(null), 2500)
    return () => clearTimeout(t)
  }, [lastAddedId, setLastAddedId])

  return (
    <section
      aria-labelledby="judul-riwayat"
      className="space-y-5 rounded-3xl border border-white/10 bg-black/60 p-5 shadow-2xl backdrop-blur-md"
    >
      <h2 id="judul-riwayat" className="font-display text-3xl tracking-wide">
        Riwayat Pemesanan
      </h2>

      {groups.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/20 p-8 text-center">
          <p className="text-5xl" aria-hidden="true">
            🍿
          </p>
          <p className="mt-2 font-semibold">Belum ada riwayat</p>
          <p className="text-sm text-stone-400">
            Cari film di panel kanan, lalu pesan tiket pertamamu.
          </p>
        </div>
      ) : (
        groups.map((g) => (
          <article key={g.date} aria-labelledby={`hari-${g.date}`}>
            <h3 id={`hari-${g.date}`} className="font-semibold text-gold">
              {formatDateLong(g.date)}
            </h3>

            <dl className="mt-2 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/10 px-3 py-2">
                <dt className="text-[11px] text-stone-300 uppercase">Total Tiket Terjual</dt>
                <dd className="font-display text-3xl">{g.totalTiket}</dd>
              </div>
              <div className="rounded-xl bg-white/10 px-3 py-2">
                <dt className="text-[11px] text-stone-300 uppercase">Total Pendapatan</dt>
                <dd className="font-display text-2xl text-gold sm:text-3xl">
                  {formatRupiah(g.totalPendapatan)}
                </dd>
              </div>
            </dl>

            <ul className="mt-3 space-y-3">
              {g.entries.map((e) => (
                <TicketStub key={e.id} $highlight={e.id === lastAddedId}>
                  <Poster
                    src={e.poster}
                    title={e.title}
                    className="h-20 w-14 shrink-0 rounded-md"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 leading-tight font-semibold">{e.title}</p>
                    <p className="text-xs text-stone-400">{e.year}</p>
                    <p className="mt-1 text-xs text-stone-300">
                      Jml <b className="text-white">{e.jml}</b> · HTM{' '}
                      <b className="text-white">{formatRupiah(e.htm)}</b>
                    </p>
                  </div>
                  <Perforation aria-hidden="true" />
                  <div className="flex flex-col items-end justify-between">
                    <button
                      type="button"
                      onClick={() => dispatch(removeEntry(e.id))}
                      aria-label={`Hapus riwayat ${e.title}`}
                      className="rounded-md px-1.5 text-sm text-stone-400 hover:bg-white/10 hover:text-rose-300 focus-visible:outline-2 focus-visible:outline-gold"
                    >
                      ✕
                  </button>
                    <div className="text-right">
                      <p className="text-[11px] text-stone-400 uppercase">Total</p>
                      <p className="font-display text-xl text-gold">{formatRupiah(e.total)}</p>
                    </div>
                </div>
        </TicketStub>
      ))}
        </ul>
      </article>
      ))
      )}
    </section>
)
}
