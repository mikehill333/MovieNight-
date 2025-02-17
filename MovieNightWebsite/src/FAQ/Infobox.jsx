import React from 'react'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';


let qaData = [
    ["What is this website about?", "This website provides information and resources on various topics."],
    ["How do I contact support?", "You can reach out via the 'Contact Us' page or email us at support@example.com."],
    ["Is there a mobile version?", "Yes! This website is fully responsive and works on mobile devices."]];


const Infobox = () => {

    return (



    <div className='items-center absolute top-60 ' >
        <Card variant="outlined" sx={{ maxWidth: 750}}>
            {qaData.map((item, index) => (
                <>
                <Box key={index} sx={{ p: 1 }}>
                        <Stack
                        direction="row"
                        sx={{ justifyContent: 'space-between', alignItems: 'center', minHeight:100 }}>

                        <Typography gutterBottom variant="h5" sx={{gap:3}}  >
                            {item[0]}
                        </Typography>

                        <Typography variant="body2" sx={{ color: 'text.secondary', gap:3} }>
                            {item[1]}
                        </Typography>

                        

                    </Stack>
                    <Divider sx={{ bgcolor: "red", height:2}}/>
                </Box >


               


                </>
            ))}
                        </Card>




        </div>
    )
}

export default Infobox
//bg-zinc-800/80 flex flex-col px-130 py-70 w-full  mb-20 items-center

//fixed top-0 left-0 w-full h-16 bg-zinc-800/90 flex items-center justify-between px-8 shadow-lg z-50

//className='bg-zinc-800/80 flex flex-col px-130 py-100  mt-60 mb-20  w-3/4 max-w-4xl min-h-[200px]'