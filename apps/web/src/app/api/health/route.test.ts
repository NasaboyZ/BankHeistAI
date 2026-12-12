import { GET } from './route';

describe('GET /api/health', () => {
  it('returns the web service health payload', async () => {
    const response = GET();
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ status: 'ok', service: 'web' });
  });
});
