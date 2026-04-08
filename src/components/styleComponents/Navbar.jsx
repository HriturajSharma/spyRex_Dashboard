import { Box, Typography } from '@mui/material'
import { IoCube } from 'react-icons/io5'

function Navbar() {
  return (
    <Box
      sx={{
        height: '53px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        backgroundColor: '#ffffff',
        // borderBottom: '1px solid #ddd'
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <IoCube size={26} />
        <Typography fontWeight="bold">Dashboard</Typography>
      </Box>
    </Box>
  )
}

export default Navbar