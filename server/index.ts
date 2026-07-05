import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

const GOOGLE_API_KEY = process.env.GOOGLE_PLACES_API_KEY
const PLACE_ID = process.env.PLACE_ID

app.get('/api/reviews', async (_req, res) => {
  if (!GOOGLE_API_KEY || GOOGLE_API_KEY === 'YOUR_API_KEY_HERE') {
    return res.status(400).json({
      error: 'Google Places API key not configured. Update GOOGLE_PLACES_API_KEY in .env',
    })
  }
  if (!PLACE_ID || PLACE_ID === 'ChIJ_____________YOUR_PLACE_ID_HERE') {
    return res.status(400).json({
      error: 'Place ID not configured. Update PLACE_ID in .env',
    })
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=name,rating,reviews,user_ratings_total&key=${GOOGLE_API_KEY}`
    const response = await fetch(url)
    const data = await response.json()

    if (data.status !== 'OK') {
      return res.status(502).json({ error: `Google API error: ${data.status}`, details: data })
    }

    res.json({
      name: data.result.name,
      rating: data.result.rating,
      totalRatings: data.result.user_ratings_total,
      reviews: data.result.reviews || [],
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reviews from Google Places API' })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', placeIdConfigured: PLACE_ID && !PLACE_ID.includes('YOUR_PLACE_ID') })
})

app.listen(PORT, () => {
  console.log(`Reviews API server running on http://localhost:${PORT}`)
})
