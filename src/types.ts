export type Car = {
  brand: string
  model: string
  color: string
  registrationNumber: string
  modelYear: number
  price: number
}

type CarLink = {
  href: string
}

export type CarResponse = Car & {
  _links: {
    self: CarLink
    car: CarLink
    owner: CarLink
  }
}

export type CarEntry = {
  car: Car
  url: string
}
