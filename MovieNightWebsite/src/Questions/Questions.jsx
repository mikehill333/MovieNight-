import React from 'react'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import QuestionBox from './QuestionBox';
import { Stack } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import Cookies from 'js-cookie';
import { data, Link } from 'react-router-dom';
import Slider from '@mui/material/Slider';


// api dictonary

let questionData = [
  ["Favorite Genres?"],
  ["Age Rating"],
  ["Decade"],
  ["Country Of Origin"],
  ["Current Mood"]
];

const options = [[
  "Action", "Adventure", "Animation", "Comedy", "Crime", "Documentary",
  "Drama", "Family", "Fantasy", "History", "Horror", "Music",
  "Mystery", "Romance", "Science Fiction", "Thriller", "TV Movie",
  "War", "Western"
], [
  "U", "PG", "12", "15", "18"
],
//["1900s", "1910s", "1920s", "1930s", "1940s", "1950s", "1960s", 
//   "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"]
// 
Array.from({ length: 2024 - 1900 + 1 }, (_, index) => 1900 + index)

  ,
[
  "United States", "Canada", "United Kingdom", "Australia", "Germany",
  "France", "Italy", "Japan", "Spain", "Mexico", "India", "South Korea",
  "China", "Brazil", "Russia", "Belgium", "Netherlands", "Sweden", "Denmark",
  "Finland", "Norway", "Poland", "Switzerland", "Argentina", "Chile",
  "South Africa", "Turkey", "Greece", "Ireland", "Portugal", "New Zealand",
  "Czech Republic", "Hungary", "Romania", "Egypt", "Thailand", "Israel",
  "Malaysia", "Singapore", "Indonesia", "Philippines", "Vietnam", "Saudi Arabia",
  "United Arab Emirates", "Kuwait", "Qatar", "Lebanon", "Pakistan", "Bangladesh",
  "Nigeria", "Kenya", "Peru", "Colombia", "Venezuela"
],
[
  "Happy", "Sad", "Romantic", "Exciting", "Funny", "Mysterious",
  "Dark", "Inspiring", "Suspenseful", "Emotional", "Nostalgic",
  "Uplifting", "Action-packed",
  "Relaxing", "Thought-provoking", "Energetic", "Creepy", "Surreal"
]

]

const Questions = () => {

  //holds the state of each of the selected answers in the survey
  const [responses, setResponses] = useState(
    questionData.map(() => [])
  );

  // API call for age ratings for country (letters in order)
  const ageRatings = ["U", "PG", "12", "15", "18"];

  
  const [rating, setRating] = React.useState([0, ageRatings.length]);
  const [years, setYears] = React.useState([1900, 2025]);

  let marks = [];

  for (let i = 0; i < ageRatings.length; i++) {
    marks.push({
      value: i,
      label: `${ageRatings[i]}`
    })
  }

  //handles the change in the selections by setting the dictionary containing the current
  //survey a new and updated dictionary while keeping other values the same
  const handleChange = (event, newValue, index) => {
    const updatedResponses = [...responses];
    updatedResponses[index] = newValue;
    if (questionData[index][0] === "Decade") {
      setYears(newValue); // This works for slider values as well
    }
    if (questionData[index][0] === "Age Rating") {
      setRating(newValue); // This works for slider values as well
    }
    setResponses(updatedResponses);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    //testing
    console.log("Form submitted with Responses:", responses)

    try {
      //send the response to the backend using axios
      const response = await axios.post("http://127.0.0.1:5000/api/Surveys"/* ${userId} once you added sessionID*/, { responses });

      //Log the response data
      console.log("Backend response to the Survey submitted: ", response.data);

      //Navigate to the "Swipe" page after the response and request was successful
      const navigate = useNavigate();
      navigate("/Swipe", { state: { responseData: data } }); //give the data retrieved to the swipe component as a state

    } catch (error) {
      console.log("Backend not happy with you >:( backend says: ", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className='items-center justify-center mt-20 h-screen ' >


        <Card variant="outlined" sx={{ maxWidth: 750 }} className='mb-10'>
          {questionData.map((question, index) => (
            <>
              <Box key={index} sx={{ p: 1 }}>
                {/* <QuestionBox key={index} label={question[0]} options={options[index]} /> */}
                <Stack
                  direction="column"
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >

                  {(question[0] != "Decade" && question[0] != "Age Rating") && <Autocomplete
                    disablePortal
                    options={options[index]}
                    sx={{ width: 300 }}
                    multiple={true}
                    onChange={(e, value) => handleChange(e, value, index)}
                    renderInput={(params) => <TextField {...params} label={question[0]} />}
                  />}

                  {(question[0] == "Decade") &&
                    <Box sx={{ width: "100%", px: 2.5 }}>
                      <span>Years</span>
                      <Slider
                        getAriaLabel={() => "Year"}
                        min={1900}
                        max={2025}
                        value={years}
                        onChange={(e, value) => handleChange(e, value, index)}
                        valueLabelDisplay="auto"
                        marks={
                          [{ value: 1900, label: `1900` }, { value: 2025, label: `2025` }]}



                      />
                    </Box>
                  }

                  {(question[0] == "Age Rating") &&
                    <Box sx={{ width: "100%", px: 2.5 }}>
                      <span>Age Rating</span>
                      <Slider
                        getAriaLabel={() => "Age Rating"}
                        min={0}
                        max={ageRatings.length - 1}
                        value={rating}
                        onChange={(e, value) => handleChange(e, value, index)}
                        valueLabelDisplay="off"
                        marks={marks}



                      />
                    </Box>}

                </Stack>

                <Divider sx={{ bgcolor: "red", height: 2, mt: 2 }} />
              </Box >
            </>
          ))}

        </Card>

        <button
          type='submit'
          className='buttons hover:bg-blue-700  opacity-90 text-white text-5xl font-bold py-2 px-4 rounded'
          style={{ backgroundColor: 'rgba(15, 170, 235, 0.2)' }}
        >
          Submit
        </button>
      </div>
    </form>
  )
}

export default Questions
//bg-zinc-800/80 flex flex-col px-130 py-70 w-full  mb-20 items-center

//fixed top-0 left-0 w-full h-16 bg-zinc-800/90 flex items-center justify-between px-8 shadow-lg z-50

//className='bg-zinc-800/80 flex flex-col px-130 py-100  mt-60 mb-20  w-3/4 max-w-4xl min-h-[200px]'