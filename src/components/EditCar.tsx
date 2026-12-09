import { useState } from 'react'
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogTitle,
  IconButton,
  Tooltip,
} from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import EditIcon from '@mui/icons-material/Edit'
import type React from 'react'
import { updateCar } from '../api/carapi'
import type { Car, CarResponse } from '../types'
import CarDialogContent from './CarDialogContent'

type EditCarProps = {
  cardata: CarResponse
}

const emptyCar = (): Car => ({
  brand: '',
  model: '',
  color: '',
  registrationNumber: '',
  modelYear: new Date().getFullYear(),
  price: 0,
})

function EditCar({ cardata }: EditCarProps): JSX.Element {
  const [open, setOpen] = useState(false)
  const [car, setCar] = useState<Car>(emptyCar)
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: updateCar,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['cars'] })
      setCar(emptyCar())
      setOpen(false)
    },
  })

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setCar((currentCar) => ({
      ...currentCar,
      [name]: name === 'modelYear' || name === 'price' ? Number(value) : value,
    }))
  }

  const openDialog = () => {
    setCar({
      brand: cardata.brand,
      model: cardata.model,
      color: cardata.color,
      registrationNumber: cardata.registrationNumber,
      modelYear: cardata.modelYear,
      price: cardata.price,
    })
    mutation.reset()
    setOpen(true)
  }

  const closeDialog = () => {
    setOpen(false)
    setCar(emptyCar())
    mutation.reset()
  }

  return (
    <>
      <Tooltip title="Edit car">
        <IconButton size="small" aria-label="edit" onClick={openDialog}>
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle>Edit car</DialogTitle>
        <CarDialogContent car={car} handleChange={handleChange} />
        {mutation.isError && (
          <Alert severity="error">
            {mutation.error instanceof Error ? mutation.error.message : 'Failed to update car.'}
          </Alert>
        )}
        <DialogActions>
          <Button onClick={closeDialog}>Cancel</Button>
          <Button
            onClick={() => mutation.mutate({ car, url: cardata._links.self.href })}
            disabled={mutation.isLoading}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default EditCar
