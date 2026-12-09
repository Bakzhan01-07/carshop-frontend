import { useState } from 'react'
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogTitle,
} from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type React from 'react'
import { addCar } from '../api/carapi'
import type { Car } from '../types'
import CarDialogContent from './CarDialogContent'

const emptyCar = (): Car => ({
  brand: '',
  model: '',
  color: '',
  registrationNumber: '',
  modelYear: new Date().getFullYear(),
  price: 0,
})

function AddCar(): JSX.Element {
  const [open, setOpen] = useState(false)
  const [car, setCar] = useState<Car>(emptyCar)
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: addCar,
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

  const closeDialog = () => {
    setOpen(false)
    setCar(emptyCar())
    mutation.reset()
  }

  return (
    <>
      <Button variant="contained" sx={{ my: 2 }} onClick={() => setOpen(true)}>
        New Car
      </Button>
      <Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle>New car</DialogTitle>
        <CarDialogContent car={car} handleChange={handleChange} />
        {mutation.isError && (
          <Alert severity="error">
            {mutation.error instanceof Error ? mutation.error.message : 'Failed to add car.'}
          </Alert>
        )}
        <DialogActions>
          <Button onClick={closeDialog}>Cancel</Button>
          <Button onClick={() => mutation.mutate(car)} disabled={mutation.isLoading}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default AddCar
