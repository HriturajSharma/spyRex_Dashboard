

import { Box } from '@mui/material'
import { Toaster } from "react-hot-toast"
import Drawer from '../src/components/styleComponents/Drower'
import './App.css'
import Navbar from './components/styleComponents/Navbar'
import RightDrawer from './components/styleComponents/RightDrower'


function App() {
  return (
    <Box>
      <Toaster position="top-center" reverseOrder={false} />
      <Navbar />

      <Box sx={{ display: 'flex',  }}>
        {/* Left Sidebar */}
        <Drawer />
        <RightDrawer/>
      </Box>
    </Box>
    
  )
}

export default App
