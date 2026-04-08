import { Box } from '@mui/material'
import DemoChart from "../styleComponents/DemoChart"
import DoumbleChart from './DoumbleChart'

function RightDrawer () {
  return (
    <Box
      sx={{
        width: 'calc(100% - 160px)',
        padding: 1,
        height: 'calc(100vh - 53px)',
        backgroundColor: '#f2f2f2',
        

        // display: "grid",
        // gridTemplateColumns: "1fr 1fr"  // ✅ correct
      }}
    >
      <div className='bg-[#f2f2f2] h-full rounded-xl  flex gap-3'>
        <Box className='bg-white w-72 h-44 rounded-xl m-23   '>
          <DemoChart />
        </Box>

        <Box className='bg-white w-72 h-44 rounded-xl m-23 shadow-md ' sx={{ height: 210, width:290 }}>
  <DoumbleChart />
</Box>
      </div>

      {/* <Card>
          <CardContent>
            <Typography gutterBottom sx={{ fontSize: 14 }}>
              Word of the Day
            </Typography>

            <Typography variant='h5'>Benevolent</Typography>

            <Typography sx={{ mb: 1.5 }}>adjective</Typography>

            <Typography variant='body2'>
              well meaning and kindly.
              <br />
              "a benevolent smile"
            </Typography>
          </CardContent>

          <CardActions>
            <Button size='small'>Learn More</Button>
          </CardActions>
        </Card> */}

    </Box>
  )
}

export default RightDrawer
