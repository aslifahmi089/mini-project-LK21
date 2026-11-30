import { useSelector } from 'react-redux'
import type { RootState } from '../store'
import { formatRupiah } from '../helpers'
import { getNamaHari } from '../helpers'

function History() {
  const bookings = useSelector((state: RootState) => state.bookings.list)

  if (bookings.length === 0) return null

  const daftarTanggal = [...new Set(bookings.map((b) => b.date))].sort().reverse()

  return (
    <div className="border border-gray-300 bg-white p-5 text-gray-800">
      <h2 className="mb-4 border-b border-gray-200 pb-3 text-xl font-bold">
        Riwayat Pemesanan
      </h2>

      {daftarTanggal.map((tanggal) => {
        const pemesananHariItu = bookings.filter((b) => b.date === tanggal)
        const totalTiket = pemesananHariItu.reduce((jumlah, b) => jumlah + b.jml, 0)
        const totalPendapatan = pemesananHariItu.reduce((jumlah, b) => jumlah + b.total, 0)

        return (
          <div key={tanggal} className="mb-4 border-b pb-4 last:border-b-0">
            <h3 className="font-bold text-red-600">
              {getNamaHari(tanggal)}, {tanggal}
            </h3>

            <table className="mt-2 w-full text-left text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-1">Film</th>
                  <th>Jml</th>
                  <th>HTM</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {pemesananHariItu.map((b) => (
                  <tr key={b.id} className="border-b">
                    <td className="py-1 pr-2">{b.title}</td>
                    <td>{b.jml}</td>
                    <td>{formatRupiah(b.htm)}</td>
                    <td>{formatRupiah(b.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-2 text-sm">
              Total Tiket Terjual: <b>{totalTiket}</b>
            </p>
            <p className="text-sm">
              Total Pendapatan: <b>{formatRupiah(totalPendapatan)}</b>
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default History
