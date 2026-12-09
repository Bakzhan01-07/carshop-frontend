import { DialogContent, Stack, TextField } from '@mui/material'
import type React from 'react'
import type { Car } from '../types'

type CarDialogContentProps = {
  car: Car
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

function CarDialogContent({ car, handleChange }: CarDialogContentProps): JSX.Element {
  return (
    <DialogContent>
      <Stack sx={{ mt: 1 }} spacing={2}>
        <TextField
          autoFocus
          name="brand"
          label="Brand"
          fullWidth
          value={car.brand}
          onChange={handleChange}
        />
        <TextField
          name="model"
          label="Model"
          fullWidth
          value={car.model}
          onChange={handleChange}
        />
        <TextField
          name="color"
          label="Color"
          fullWidth
          value={car.color}
          onChange={handleChange}
        />
        <TextField
          name="modelYear"
          label="Year"
          type="number"
          fullWidth
          value={car.modelYear}
          onChange={handleChange}
        />
        <TextField
          name="registrationNumber"
          label="Reg.nr."
          fullWidth
          value={car.registrationNumber}
          onChange={handleChange}
        />
        <TextField
          name="price"
          label="Price"
          type="number"
          fullWidth
          value={car.price}
          onChange={handleChange}
        />
      </Stack>
    </DialogContent>
  )
}

export default CarDialogContent
