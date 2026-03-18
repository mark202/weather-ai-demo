import { Router, Request, Response } from 'express';
import fetch from 'node-fetch';
import { WeatherstackResponse, WeatherApiResponse } from '../types/weatherstack';

const router = Router();

const WEATHERSTACK_BASE_URL = 'http://api.weatherstack.com/current';

router.get('/', async (req: Request, res: Response) => {
  const query = req.query.query as string | undefined;

  if (!query || query.trim() === '') {
    res.status(400).json({ error: 'Missing required parameter: query' });
    return;
  }

  const apiKey = process.env.WEATHERSTACK_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'Server configuration error: API key not set' });
    return;
  }

  const url = `${WEATHERSTACK_BASE_URL}?access_key=${apiKey}&query=${encodeURIComponent(query.trim())}&units=m`;

  try {
    const apiResponse = await fetch(url);
    const data = (await apiResponse.json()) as WeatherstackResponse;

    if (data.error) {
      const friendlyMessages: Record<number, string> = {
        101: 'Invalid API key. Please check your WEATHERSTACK_API_KEY.',
        102: 'Your account is inactive. Please check your Weatherstack subscription.',
        103: 'Invalid API function requested.',
        104: 'Monthly API request limit reached.',
        105: 'HTTPS access is not supported on the free plan — the app uses HTTP correctly.',
        106: 'The requested resource does not exist.',
        301: 'Invalid units specified.',
        615: 'Location not found. Please try a different city name.',
      };
      const message = friendlyMessages[data.error.code] ?? 'Unable to retrieve weather data. Please try again.';
      const statusCode = data.error.code === 615 ? 404 : 502;
      res.status(statusCode).json({ error: message, notFound: data.error.code === 615 });
      return;
    }

    if (!data.location || !data.current) {
      res.status(404).json({ error: 'Location not found' });
      return;
    }

    const weather: WeatherApiResponse = {
      location: data.location.name,
      country: data.location.country,
      localtime: data.location.localtime,
      lat: parseFloat(data.location.lat),
      lon: parseFloat(data.location.lon),
      temperature: data.current.temperature,
      feelslike: data.current.feelslike,
      description: data.current.weather_descriptions[0] ?? 'Unknown',
      icon: data.current.weather_icons[0] ?? '',
      humidity: data.current.humidity,
      windSpeed: data.current.wind_speed,
      windDir: data.current.wind_dir,
      visibility: data.current.visibility,
      uvIndex: data.current.uv_index,
      cloudCover: data.current.cloudcover,
      pressure: data.current.pressure,
      isDay: data.current.is_day === 'yes',
    };

    res.json(weather);
  } catch {
    res.status(503).json({ error: 'Unable to reach weather service. Please try again.' });
  }
});

export default router;
