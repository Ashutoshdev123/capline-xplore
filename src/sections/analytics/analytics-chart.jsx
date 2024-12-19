import React from 'react'
import ReactApexChart from 'react-apexcharts';
 
import { Grid } from '@mui/material';

const Analyticchart = () => {

    const state = {
        series: [{
            name: "Desktops",
            data: [10, 41, 35, 51, 49, 62, 69, 91, 148]
        }],
        options: {
          chart: {
            height: 350,
            type: 'line',
            zoom: {
              enabled: false
            }
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            curve: 'straight',
            width: 2, 
          },
          title: {
            text: 'Product Trends by Month',
            align: 'left'
          },
          grid: {
            row: {
              colors: ['#f3f3f3', 'transparent'],
              opacity: 0.5
            },
          },
          xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
          }
        },
      };

      

  return (
    <Grid item xs={12} sx={{ mt: 4 }}>
          <div id="chart" style={{ width: '60%' }}> 
            <ReactApexChart options={state.options} series={state.series} type="line" height={350} />
          </div>
        </Grid>
  )
}

export default Analyticchart
