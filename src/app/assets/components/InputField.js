import React from 'react'
import { TextField } from '@mui/material'

function InputField({ fullWidth, size, placeholder, type }) {
  return (
    <TextField
      fullWidth={fullWidth}
      size={size}
      placeholder={placeholder}
      type={type}
      sx={{
        ".MuiInputBase-root": {
          fontSize: "14px"
        }
      }}
    />
  )
}

export default InputField