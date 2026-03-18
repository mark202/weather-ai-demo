import request from 'supertest';
import express from 'express';
import weatherRouter from '../src/routes/weather';

// Mock node-fetch
jest.mock('node-fetch', () => jest.fn());
import fetch from 'node-fetch';
const { Response } = jest.requireActual('node-fetch');
const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

const app = express();
app.use(express.json());
app.use('/api/weather', weatherRouter);

const mockWeatherstackSuccess = {
  request: { type: 'City', query: 'London, United Kingdom', language: 'en', unit: 'm' },
  location: {
    name: 'London',
    country: 'United Kingdom',
    region: 'City of London',
    lat: '51.517',
    lon: '-0.106',
    timezone_id: 'Europe/London',
    localtime: '2026-03-18 12:00',
    localtime_epoch: 1742299200,
    utc_offset: '0.0',
  },
  current: {
    observation_time: '12:00 PM',
    temperature: 12,
    weather_code: 116,
    weather_icons: ['https://assets.weatherstack.com/images/wsymbols01_png_64/wsymbol_0004_black_low_cloud.png'],
    weather_descriptions: ['Partly Cloudy'],
    wind_speed: 15,
    wind_degree: 270,
    wind_dir: 'W',
    pressure: 1012,
    precip: 0,
    humidity: 72,
    cloudcover: 50,
    feelslike: 9,
    uv_index: 3,
    visibility: 10,
    is_day: 'yes' as const,
  },
};

describe('GET /api/weather', () => {
  beforeEach(() => {
    process.env.WEATHERSTACK_API_KEY = 'test-api-key';
    jest.clearAllMocks();
  });

  it('returns weather data for a valid location', async () => {
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify(mockWeatherstackSuccess), { status: 200 })
    );

    const res = await request(app).get('/api/weather?query=London');

    expect(res.status).toBe(200);
    expect(res.body.location).toBe('London');
    expect(res.body.country).toBe('United Kingdom');
    expect(res.body.temperature).toBe(12);
    expect(res.body.description).toBe('Partly Cloudy');
    expect(res.body.isDay).toBe(true);
  });

  it('returns 400 when query parameter is missing', async () => {
    const res = await request(app).get('/api/weather');

    expect(res.status).toBe(400);
    expect(res.body.error).toContain('query');
  });

  it('returns 400 when query parameter is empty', async () => {
    const res = await request(app).get('/api/weather?query=');

    expect(res.status).toBe(400);
  });

  it('returns 404 when location is not found', async () => {
    mockFetch.mockResolvedValueOnce(
      new Response(
        JSON.stringify({ error: { code: 615, type: 'request_failed', info: 'Your API request failed.' } }),
        { status: 200 }
      )
    );

    const res = await request(app).get('/api/weather?query=xyznotreal123');

    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });

  it('returns 503 when external API is unreachable', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));

    const res = await request(app).get('/api/weather?query=London');

    expect(res.status).toBe(503);
    expect(res.body.error).toContain('Unable to reach');
  });
});
