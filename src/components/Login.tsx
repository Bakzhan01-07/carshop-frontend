import { useState } from 'react'
import axios from 'axios'
import { Button, Snackbar, Stack, TextField } from '@mui/material'
import Carlist from './Carlist'

type User = {
  username: string
  password: string
}

function Login(): JSX.Element {
  const [user, setUser] = useState<User>({ username: '', password: '' })
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [open, setOpen] = useState(false)

  const handleLogin = async (): Promise<void> => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, user, {
        headers: { 'Content-Type': 'application/json' },
      })
      const jwtToken = res.headers.authorization

      sessionStorage.setItem('jwt', jwtToken)
      setIsAuthenticated(true)
    } catch {
      setOpen(true)
    }
  }

  const handleLogout = (): void => {
    setIsAuthenticated(false)
    sessionStorage.setItem('jwt', '')
  }

  if (isAuthenticated) {
    return <Carlist logout={handleLogout} />
  }

  return (
    <>
      <Stack spacing={2} sx={{ maxWidth: 360, mt: 4 }}>
        <TextField
          label="Username"
          value={user.username}
          onChange={(event) => setUser({ ...user, username: event.target.value })}
        />
        <TextField
          label="Password"
          type="password"
          value={user.password}
          onChange={(event) => setUser({ ...user, password: event.target.value })}
        />
        <Button variant="contained" onClick={handleLogin}>Login</Button>
      </Stack>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        message="Login failed: Check your username and password"
      />
    </>
  )
}

export default Login
