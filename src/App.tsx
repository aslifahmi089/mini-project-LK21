import { Box, Chip, Container, Divider, Stack, Typography } from '@mui/material'
import { Helmet } from 'react-helmet-async'
import { useAppSelector } from './app/store'
import History from './features/bookings/History'
import BookingForm from './features/bookings/BookingForm'

function App() {
  const adaRiwayat = useAppSelector((state) => state.bookings.list.length > 0)

  return (
    <>
      <Helmet>
        <title>LK21</title>
        <meta
          name="description"
          content="Cari film, pilih tanggal, dan pesan tiket bioskop dengan harga otomatis sesuai hari."
        />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content="LK21 — Pemesanan Tiket Bioskop" />
        <meta property="og:description" content="Cari film dan pesan tiket bioskop dengan mudah." />
      </Helmet>
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 }, minHeight: '100vh' }}>
        <Box component="header" sx={{ mb: 3.5 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'flex-end' },
            }}
          >
            <Box>
              <Typography
                component="p"
                variant="overline"
                color="primary"
                sx={{ letterSpacing: '0.24em', fontWeight: 700 }}
              >
              </Typography>
              <Typography
                component="h1"
                sx={{
                  fontWeight: 950,
                  fontSize: { xs: '3.5rem', sm: '4.75rem' },
                  letterSpacing: '-0.09em',
                  lineHeight: 0.95,
                  color: 'common.white',
                }}
              >
                LK
                <Typography
                  component="span"
                  sx={{
                    color: 'primary.main',
                    fontSize: 'inherit',
                    fontWeight: 'inherit',
                    lineHeight: 'inherit',
                    letterSpacing: 'inherit',
                  }}
                >
                  21
                </Typography>
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
              </Typography>
            </Box>
            <Chip
              label="TICKET BOOKING"
              variant="outlined"
              sx={{
                borderColor: 'rgba(249, 115, 22, 0.55)',
                color: 'text.secondary',
                letterSpacing: '0.08em',
                fontSize: '0.7rem',
              }}
            />
          </Stack>
          <Divider sx={{ mt: 3, borderColor: 'rgba(249, 115, 22, 0.65)' }} />
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: adaRiwayat
              ? { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1.15fr)' }
              : 'minmax(0, 34rem)',
            gap: { xs: 2, md: 3 },
            alignItems: 'start',
            justifyContent: 'center',
          }}
        >
          <History />
          <BookingForm />
        </Box>
      </Container>
    </>
  )
}

export default App
