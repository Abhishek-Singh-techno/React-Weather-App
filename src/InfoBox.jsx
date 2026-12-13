import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({info}){
    const INIT_URL = "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

const HOT_URL = "https://plus.unsplash.com/premium_photo-1752192844741-b1ac61040e93?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
const COLD_URL = "https://images.unsplash.com/photo-1564314968303-86c5df2b9a4c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
const RAIN_URL = "https://images.unsplash.com/photo-1513774775025-b2612b7ec096?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    
    return(
   <div className="InfoBox">
    <div className="cardContainer">
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image= 
        {
        info.humidity > 80 
        ? RAIN_URL 
        : info.temp > 15
        ? HOT_URL 
        : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {
        info.humidity > 80 
        ? <ThunderstormIcon/>
        : info.temp > 15
        ? <SunnyIcon/>
        : <AcUnitIcon/>
        }
        </Typography>
        <Typography variant="body2"  color="text.secondary" component={"span"} >
         <p>Temperature = {info.temp}&deg;C</p> 
          <p>Humidity = {info.humidity}</p>
          <p>Min Temp = {info.tempMin}&deg;C</p> 
          <p>Max Temp = {info.tempMax}&deg;C</p> 
          <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feelslike}&deg;C</p> 
        </Typography>
      </CardContent>
    </Card>
    </div>
   </div>
    );
}