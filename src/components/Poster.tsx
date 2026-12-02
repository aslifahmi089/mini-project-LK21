import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { posterLoadFailed } from '../features/bookings/bookingDraftSlice'
import { useAppDispatch, useAppSelector } from '../app/store'

interface Props {
  src: string
  title: string
  sx?: SxProps<Theme>
}

export default function Poster({ src, title, sx }: Props) {
  const dispatch = useAppDispatch()
  const failed = useAppSelector((state) => state.bookingDraft.failedPosterUrls.includes(src))
  const empty = !src || src === 'N/A' || failed

  if (empty) {
    return (
      <Box
        role="img"
        aria-label={`Poster ${title} tidak tersedia`}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #44403c, #1c1917)',
          fontSize: '1.875rem',
          ...sx,
        }}
      >🎬</Box>
    )
  }
  return (
    <Box
      component="img"
      src={src}
      alt={`Poster film ${title}`}
      loading="lazy"
      onError={() => dispatch(posterLoadFailed(src))}
      sx={{ objectFit: 'cover', ...sx }}
    />
  )
}
