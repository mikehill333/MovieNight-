import React from 'react'
import Sidebar from '../Nav and Side bars/Sidebar'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Autocomplete } from '@mui/material';
import TextField from '@mui/material/TextField';
import { useState } from 'react';
import Cookies from 'js-cookie';
import Button from '@mui/material/Button';

const Settings = () => {

    let data = [
        ["User Country",[
            "AE", "AL", "AR", "AT", "AU", "BA", "BB", "BE", "BG", "BH", "BO", "BR", "BS", "CA", "CH", "CL", "CO", "CR", "CV", "CZ", 
            "DE", "DK", "DO", "EC", "EE", "EG", "ES", "FI", "FJ", "FR", "GB", "GF", "GI", "GR", "GT", "HK", "HN", "HR", "HU", "ID", "IE", 
            "IL", "IN", "IQ", "IS", "IT", "JM", "JO", "JP", "KR", "KW", "LB", "LI", "LT", "LV", "MD", "MK", "MT", "MU", "MX", "MY", "MZ", 
            "NL", "NO", "NZ", "OM", "PA", "PE", "PH", "PK", "PL", "PS", "PT", "PY", "QA", "RO", "RS", "RU", "SA", "SE", "SG", "SI", "SK", 
            "SM", "SV", "TH", "TR", "TT", "TW", "UG", "US", "UY", "VE", "YE", "ZA"
          ], ["Country Code"]]];

    const [selectedOptions, setSelectedOptions] = useState(new Array(data.length).fill([]));

    // Step 2: Handle change in Autocomplete selection
    const handleChange = (event, value, index) => {
        const updatedSelectedOptions = [...selectedOptions];
        updatedSelectedOptions[index]= value;
        setSelectedOptions(updatedSelectedOptions);
        
    };

    // Step 3: Handle submit (passing selected data to another page)
    const handleSubmit = () => {
        /// send to backend
        console.log("Selected data: ", selectedOptions);
        window.alert("Settings Saved");
        Cookies.set('settings', JSON.stringify(selectedOptions), { expires: 7 });

    };


        

  return (
    <div className='relative flex flex-col max-h-screen'>
    <Sidebar className="left-0 top-0"/>
    <h1>Settings</h1>
    <div className='h-screen flex items-center justify-center'>
    <Card variant="outlined" sx={{ maxWidth: 750}}>
            {data.map((item, index) => (
                       <div key = {index}>
                <Box key={index} sx={{ p: 1 }}>
                        <Stack
                        direction="row"
                        sx={{ justifyContent: 'space-between', alignItems: 'center', minHeight:100 }}>

                        <Typography gutterBottom variant="h5" sx={{gap:3}}  >
                            {item[0]}
                        </Typography>

                        <Typography variant="body2" sx={{ color: 'text.secondary', gap:3} }>
                               <Autocomplete className='mx-5'
                                 disablePortal
                                 options={item[1]}
                                 sx={{ width: 300 }}
                                 onChange={(e, value) => handleChange(e, value, index)} 
                                 renderInput={(params) => <TextField {...params} label={item[2]} />}
                               />
                        </Typography>

                        

                    </Stack>
                    <Divider sx={{ bgcolor: "red", height:2}}/>
                </Box >


               


                </div>
            ))}

                        </Card>

                       

    </div>
    <button className= " text-white  hover:text-blue-300  bg-blue-500/10 text-4xl  font-bold  px-3  py-6 mt-10 rounded-xl mb-30" onClick={handleSubmit}>Confirm</button>

    </div>
  )
}

export default Settings