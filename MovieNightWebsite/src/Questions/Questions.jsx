import React from 'react'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Autocomplete  from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import QuestionBox from './QuestionBox';


let questionData= [
    ["Favorite Genre?"],
    ["How do I contact support?"]];
const options = [[
        "Action", "Adventure", "Animation", "Comedy", "Crime", "Documentary", 
        "Drama", "Family", "Fantasy", "History", "Horror", "Music", 
        "Mystery", "Romance", "Science Fiction", "Thriller", "TV Movie", 
        "War", "Western"
      ], [
        "U","PG","12","15","18"
      ]]

const Questions = () => {

    return (



    <div className='items-center absolute top-60 ' >




        <Card variant="outlined" sx={{ maxWidth: 750}}>
            {questionData.map((question, index) => (
                <>
                <Box key={index} sx={{ p: 1 }}>
                <QuestionBox key={index} label={question[0]} options={options[index]} />
                       
                <Divider sx={{ bgcolor: "red", height:2,mt:2}}/>
                </Box >


               


                </>
            ))}
                        </Card>




        </div>
    )
}

export default Questions
//bg-zinc-800/80 flex flex-col px-130 py-70 w-full  mb-20 items-center

//fixed top-0 left-0 w-full h-16 bg-zinc-800/90 flex items-center justify-between px-8 shadow-lg z-50

//className='bg-zinc-800/80 flex flex-col px-130 py-100  mt-60 mb-20  w-3/4 max-w-4xl min-h-[200px]'