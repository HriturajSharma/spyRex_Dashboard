    import React from 'react'
import Chart from 'react-apexcharts'

    function DoumbleChart() {

        const options = {
            chart: {
              type: 'rangeBar',
              toolbar: { show: false }
            },
            plotOptions: {
              bar: {
                isDumbbell: true,
                columnWidth: 6,
                dumbbellColors: [['#008FFB', '#00E396']]
              }
            },
          
          }

    const series = [
        {
        data: [
            { x: '2008', y: [2800, 4500] },
            { x: '2009', y: [3200, 4100] },
            { x: '2011', y: [3000, 4600] },
            { x: '2012', y: [3500, 4100] },
        
        ]
        }
    ]

    return (
        <div>
        <Chart
            options={options}
            series={series}
            type="rangeBar"
            height={200}
        />
        </div>
    )
    }

    export default DoumbleChart