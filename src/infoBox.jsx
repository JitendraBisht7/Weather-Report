import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
import "./infoBox.css"

export default function InfoBox({ info }) {

    const INIT_URL = "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNsb3VkfGVufDB8fDB8fHww"

    return(
        <div className="InfoBox">
            <h4>WeatherInfo - {info.weather}</h4>
            <div className="cardContainer">
                <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" color='text.secondary' component={"span"}>
          <p>Temperature - {info.temp}&deg;C</p>
          <p>Humidity - {info.humidity}</p>
          <p>Min Temp - {info.tempMin}&deg;C</p>
          <p>Max Temp - {info.tempMax}&deg;C</p>
          <p>The weather can be described as <b>{info.weather}</b> and feels like - {info.feelsLike}&deg;c</p>
        </Typography>
      </CardContent>
    </Card>
            </div>
            
        </div>
    )
}