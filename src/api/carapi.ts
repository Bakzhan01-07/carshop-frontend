import axios, { type AxiosRequestConfig } from 'axios'
import type { Car, CarEntry, CarResponse } from '../types'

const carsUrl = `${import.meta.env.VITE_API_URL}/api/cars`

function getAxiosConfig(): AxiosRequestConfig {
  const token = sessionStorage.getItem('jwt')

  return {
    headers: {
      Authorization: token,
      'Content-Type': 'application/json',
    },
  }
}

export async function getCars(): Promise<CarResponse[]> {
  const response = await axios.get<{ _embedded?: { cars?: CarResponse[] } }>(carsUrl, getAxiosConfig())
  return response.data._embedded?.cars ?? []
}

export async function deleteCar(link: string): Promise<void> {
  await axios.delete(link, getAxiosConfig())
}

export async function addCar(car: Car): Promise<CarResponse> {
  const response = await axios.post<CarResponse>(carsUrl, car, getAxiosConfig())
  return response.data
}

export async function updateCar(carEntry: CarEntry): Promise<CarResponse> {
  const response = await axios.put<CarResponse>(carEntry.url, carEntry.car, getAxiosConfig())
  return response.data
}
