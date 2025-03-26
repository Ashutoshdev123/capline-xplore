/* eslint-disable react/prop-types */
import React from 'react';

import { Box, Card, Grid, Link, Avatar, CardMedia, Typography,CardContent } from '@mui/material';

import girlImage from "../../../public/assets/avators/girl.jpeg"
import Image4 from "../../../public/assets/avators/images (4).png"
import Image3 from "../../../public/assets/avators/images (3).png"
import Image2 from "../../../public/assets/avators/images (2).png"
import Image5 from "../../../public/assets/avators/images (5).png"
import Image1 from "../../../public/assets/avators/images (1).jpeg"

// Sample images for the cards
const sampleImages = [
    "https://www.shutterstock.com/image-illustration/technological-background-abstract-computer-motherboard-600nw-770373916.jpg",
    "https://wallpaperbat.com/img/702933-electro-music-wallpaper-hd.jpg",
    "https://e1.pxfuel.com/desktop-wallpaper/543/732/desktop-wallpaper-causal-ai-causality.jpg",
    "https://img.freepik.com/free-photo/glasses-lie-laptop-reflecting-light-from-screen-dark_169016-52267.jpg",
    "https://wallpapers.com/images/hd/android-developer-3lwz33aklmqobkp0.jpg",
    "https://png.pngtree.com/thumb_back/fh260/background/20231002/pngtree-illustration-of-a-3d-render-showcasing-a-concept-of-web-ui-image_13584942.png",
];

// Sample avatars
const avatars = [
  Image1,
  Image4,
  Image3,
  girlImage,  // Corrected local path
  Image2,
  Image5,
];

// Card Componen
const CardComponent = ({ number, name, email, position, image, avatar }) => (
    <Card sx={{ maxWidth: 450, borderRadius: 4, boxShadow: 3, overflow: 'hidden', marginLeft: 2, marginRight: 2, position: 'relative' }}>
      {/* Card Image */}
      <CardMedia component="img" height="140" image={image} alt="Card Image" />
  
      {/* Avatar with Wane Effect */}
      <Box sx={{
        position: "absolute",
        top: 100,
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "white",
        width: 90,
        height: 90,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: 3
      }}>
        <Avatar src={avatar} alt={name} sx={{ width: 80, height: 80 }} />
      </Box>
  
      <CardContent sx={{ mt: 4 }}> {/* Adjust margin-top to shift text down */}
        {/* Name and Date */}
        <Typography variant="h6" fontWeight="bold" textAlign="center">
          {name}
        </Typography>
  
        {/* Position */}
        <Typography variant="body2" color="text.secondary" textAlign="center">
          {position}
        </Typography>
  
        <Typography variant="body2" color="text.secondary" textAlign="center">
        <Link href={`mailto:${email}`} underline="hover" sx={{ cursor: 'pointer', color: 'blue' }}>
          {email}
          </Link>
        </Typography>        
      </CardContent>
    </Card>
  );
  

// Main Card List Component
const CardList = () => {
  const data = [
    { number: 1, name: "Rishav Singh", email: "rishavsingh@caplineservices.com", position: "Process Lead" },
    { number: 2, name: "Mohd Ubaish", email: "ubaishmalik@caplineservices.com", position: "Sr. Software Developer" },
    { number: 3, name: "Vaibhav Mittal", email: "vaibhavmittal@caplineservices.com", position: "Associate Software Developer" },
    { number: 4, name: "Pooja Agrawal", email: "poojaagrawal@caplineservices.com", position: "Associate Software Developer" },
    { number: 5, name: "Rohit Kumar", email: "rohitkumar@caplineservices.com", position: "Software Developer" },
    { number: 6, name: "Ashutosh Kumar", email: "shutoshkumar@caplineservices.com", position: "Software Developer" },
  ];

  return (
<Grid container spacing={3} alignItems="stretch" columnSpacing={2}  sx={{Left:0.5,}}>
  {data.map((item, index) => (
    <Grid item key={item.number} xs={12} sm={6} md={4}>
      <CardComponent 
        {...item} 
        image={sampleImages[index % sampleImages.length]} 
        avatar={avatars[index % avatars.length]} 
      />
    </Grid>
  ))}
</Grid>

  );
};

export default CardList;
