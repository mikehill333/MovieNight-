import React from 'react'
import Autocomplete  from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';

const QuestionBox = ({label,options}) => {
  return (
    <Stack
    direction="column"

    sx={{ justifyContent: 'space-between', alignItems: 'center' }}>








    


    <Autocomplete
      disablePortal
      options={options}
      sx={{ width: 300 }}
      multiple= {true}
      renderInput={(params) => <TextField {...params} label={label} />}
    />
    </Stack>
  )
}

export default QuestionBox