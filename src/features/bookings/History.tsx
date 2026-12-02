import {
  Box,
  Card,
  CardContent,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { selectBookingsByDay } from './bookingSlice'
import { formatRupiah, getNamaHari } from '../../shared/helpers'
import { useAppSelector } from '../../app/store'
import Poster from '../../components/Poster'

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
          <Box
            component="section"
            key={group.date}
            sx={{
              mb: 3,
              pb: 3,
              borderBottom: '1px solid rgba(255,255,255,0.15)',
              '&:last-child': { mb: 0, pb: 0, borderBottom: 0 },
            }}
          >
            <Typography component="h3" variant="subtitle1" color="primary" sx={{ fontWeight: 700 }}>
              {getNamaHari(group.date)}, {group.date}
            </Typography>

            <TableContainer sx={{ mt: 1 }}>
              <Table size="small" aria-label={`Pemesanan tanggal ${group.date}`}>
                <TableHead>
                  <TableRow>
                    <TableCell>Film</TableCell>
                    <TableCell align="right">Jumlah</TableCell>
                    <TableCell align="right">HTM</TableCell>
                    <TableCell align="right">Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {group.bookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell sx={{ pl: 0 }}>
                        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                          <Poster
                            src={booking.poster}
                            title={booking.title}
                            sx={{ width: 36, height: 48, flexShrink: 0, objectFit: 'cover' }}
                          />
                          <Typography variant="body2">{booking.title}</Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="right">{booking.jml}</TableCell>
                      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                        {formatRupiah(booking.htm)}
                      </TableCell>
                      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                        {formatRupiah(booking.total)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
              <Typography variant="body2">
                Total tiket terjual: <strong>{group.totalTiket}</strong>
              </Typography>
              <Typography variant="body2">
                Total pendapatan: <strong>{formatRupiah(group.totalPendapatan)}</strong>
              </Typography>
            </Box>
          </Box>
        ))}
      </CardContent>
    </Card>
  )
}

export default History
