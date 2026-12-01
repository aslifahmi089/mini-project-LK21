import { Box, Card, CardContent, Typography } from '@mui/material'
import { selectBookingsByDay } from '../bookingSlice'
import { formatRupiah, getNamaHari } from '../helpers'
import { useAppSelector } from '../store'
import Poster from './Poster'

function History() {
  const groups = useAppSelector(selectBookingsByDay)

  if (groups.length === 0) return null

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 0,
        color: 'text.primary',
        bgcolor: 'rgba(15, 15, 15, 0.94)',
        borderColor: 'rgba(255, 255, 255, 0.16)',
        boxShadow: '0 20px 55px rgba(0, 0, 0, 0.32)',
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Typography
          component="p"
          variant="overline"
          color="primary"
          sx={{ letterSpacing: '0.16em', fontWeight: 700 }}
        >
        </Typography>
        <Typography component="h2" variant="h5" gutterBottom sx={{ fontWeight: 800 }}>
          Riwayat Pemesanan
        </Typography>

        {groups.map((group) => (
          <section key={group.date} className="mb-5 border-b border-white/15 pb-5 last:mb-0">
            <Typography component="h3" variant="subtitle1" color="primary" sx={{ fontWeight: 700 }}>
              {getNamaHari(group.date)}, {group.date}
            </Typography>

            <div className="overflow-x-auto">
              <table className="mt-2 w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/20 text-stone-400">
                    <th className="py-2 pr-2">Film</th>
                    <th className="px-1">Jumlah</th>
                    <th className="px-1">HTM</th>
                    <th className="px-1">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {group.bookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-white/10">
                      <td className="py-2 pr-2">
                        <div className="flex items-center gap-2">
                          <Poster
                            src={booking.poster}
                            title={booking.title}
                            className="h-12 w-9 shrink-0 object-cover"
                          />
                          <span>{booking.title}</span>
                        </div>
                      </td>
                      <td className="px-1">{booking.jml}</td>
                      <td className="px-1 whitespace-nowrap">{formatRupiah(booking.htm)}</td>
                      <td className="px-1 whitespace-nowrap">{formatRupiah(booking.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
              <Typography variant="body2">
                Total tiket terjual: <strong>{group.totalTiket}</strong>
              </Typography>
              <Typography variant="body2">
                Total pendapatan: <strong>{formatRupiah(group.totalPendapatan)}</strong>
              </Typography>
            </Box>
          </section>
        ))}
      </CardContent>
    </Card>
  )
}

export default History
