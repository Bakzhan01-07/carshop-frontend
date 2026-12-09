# Car Shop frontend

## Deploy to Netlify

Connect the GitHub repository in Netlify and set:

- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL` = your backend base URL, for example
  `https://<ваш-домен>.elasticbeanstalk.com` (without a trailing slash)

Set `VITE_API_URL` in the Netlify site's environment variables before deploying.
The value is read during the build. Configure the backend CORS policy to allow
your Netlify site URL. `public/_redirects` enables client-side SPA routes.

For local development, copy `.env.example` to `.env` and set
`VITE_API_URL=http://localhost:8080`.
