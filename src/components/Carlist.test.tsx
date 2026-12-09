import type React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { deleteCar, getCars } from '../api/carapi'
import type { CarResponse } from '../types'
import Carlist from './Carlist'

vi.mock('../api/carapi', () => ({
  addCar: vi.fn(),
  deleteCar: vi.fn(),
  getCars: vi.fn(),
  updateCar: vi.fn(),
}))

vi.mock('@mui/x-data-grid', () => ({
  DataGrid: ({
    rows,
    columns,
  }: {
    rows: CarResponse[]
    columns: Array<{
      field: string
      headerName?: string
      renderCell?: (params: { row: CarResponse }) => React.ReactNode
    }>
  }) => (
    <table>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.field}>{column.headerName}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row._links.self.href}>
            {columns.map((column) => (
              <td key={column.field}>
                {column.renderCell
                  ? column.renderCell({ row })
                  : String(row[column.field as keyof CarResponse])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
  GridToolbar: () => null,
}))

const car: CarResponse = {
  brand: 'Toyota',
  model: 'Corolla',
  color: 'Blue',
  registrationNumber: 'ABC-123',
  modelYear: 2022,
  price: 25000,
  _links: {
    self: { href: '/cars/1' },
    car: { href: '/cars/1' },
    owner: { href: '/owners/1' },
  },
}

function renderCarlist(): ReturnType<typeof render> {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <Carlist />
    </QueryClientProvider>,
  )
}

describe('Carlist', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
  })

  it('shows a loading message while cars are being fetched', () => {
    vi.mocked(getCars).mockReturnValue(new Promise(() => {}))

    renderCarlist()

    expect(screen.getByRole('alert')).toHaveTextContent('Loading cars...')
  })

  it('shows an error when loading cars fails', async () => {
    vi.mocked(getCars).mockRejectedValue(new Error('API unavailable'))

    renderCarlist()

    expect(await screen.findByText('API unavailable')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('API unavailable')
  })

  it('renders car fields and deletes a row after confirmation', async () => {
    const user = userEvent.setup()
    vi.mocked(getCars).mockResolvedValue([car])
    vi.mocked(deleteCar).mockResolvedValue()

    renderCarlist()

    expect(await screen.findByText('Toyota')).toBeInTheDocument()
    for (const header of [
      'Brand',
      'Model',
      'Color',
      'Registration number',
      'Model year',
      'Price',
    ]) {
      expect(screen.getByRole('columnheader', { name: header })).toBeInTheDocument()
    }

    await user.click(screen.getByRole('button', { name: 'delete' }))

    expect(window.confirm).toHaveBeenCalledWith('Delete Toyota Corolla?')
    await waitFor(() => {
      expect(deleteCar).toHaveBeenCalledWith('/cars/1')
    })
  })
})
