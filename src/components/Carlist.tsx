import { useState } from 'react'
import {
  Alert,
  Button,
  IconButton,
  Stack,
  Snackbar,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import {
  DataGrid,
  GridToolbar,
} from '@mui/x-data-grid'
import type { GridColDef } from '@mui/x-data-grid'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteCar, getCars } from '../api/carapi'
import type { CarResponse } from '../types'
import AddCar from './AddCar'
import EditCar from './EditCar'

type CarlistProps = {
  logout?: () => void
}

function Carlist({ logout }: CarlistProps): JSX.Element {
  const queryClient = useQueryClient()
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const { data = [], error, isSuccess } = useQuery({
    queryKey: ['cars'],
    queryFn: getCars,
  })
  const deleteMutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['cars'] })
      setSnackbarOpen(true)
    },
  })

  const columns: GridColDef<CarResponse>[] = [
    { field: 'brand', headerName: 'Brand', flex: 1, minWidth: 120 },
    { field: 'model', headerName: 'Model', flex: 1, minWidth: 120 },
    { field: 'color', headerName: 'Color', flex: 1, minWidth: 100 },
    { field: 'registrationNumber', headerName: 'Registration number', flex: 1, minWidth: 180 },
    { field: 'modelYear', headerName: 'Model year', type: 'number', flex: 1, minWidth: 120 },
    { field: 'price', headerName: 'Price', type: 'number', flex: 1, minWidth: 120 },
    {
      field: 'edit',
      headerName: 'Edit',
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params) => <EditCar cardata={params.row} />,
    },
    {
      field: 'delete',
      headerName: 'Delete',
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <IconButton
          color="error"
          size="small"
          aria-label="delete"
          disabled={deleteMutation.isLoading}
          onClick={() => {
            const { brand, model, _links } = params.row
            if (window.confirm(`Delete ${brand} ${model}?`)) {
              deleteMutation.mutate(_links.self.href)
            }
          }}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      ),
    },
  ]

  if (error) {
    return <Alert severity="error">{error instanceof Error ? error.message : 'Failed to load cars.'}</Alert>
  }

  if (!isSuccess) {
    return <Alert severity="info">Loading cars...</Alert>
  }

  return (
    <>
      <Stack
        direction="row"
        sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}
      >
        <AddCar />
        <Button onClick={logout}>Log out</Button>
      </Stack>
      {deleteMutation.isError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {deleteMutation.error instanceof Error
            ? deleteMutation.error.message
            : 'Failed to delete car.'}
        </Alert>
      )}
      <DataGrid
        autoHeight
        rows={data}
        columns={columns}
        getRowId={(row) => row._links.self.href}
        disableRowSelectionOnClick
        slots={{ toolbar: GridToolbar }}
        pageSizeOptions={[5, 10, 25]}
      />
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        message="Car deleted"
        onClose={() => setSnackbarOpen(false)}
      />
    </>
  )
}

export default Carlist
