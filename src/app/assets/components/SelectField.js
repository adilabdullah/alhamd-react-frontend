import React from 'react'
import { MenuItem, TextField } from '@mui/material'

function SelectField({ fullWidth, data, label }) {
  return (
    <TextField
      select
      size='small'
      fullWidth={fullWidth}
      label={label}
      sx={{
        ".MuiInputBase-root": {
          fontSize: "14px"
        },
        ".MuiFormLabel-root": {
          fontSize: "14px"
        }
      }}
    >
      {data.map((item, i) => (
        <MenuItem key={i} value={item.value}>{item.name}</MenuItem>
      ))}
    </TextField>
  )
}

export default SelectField