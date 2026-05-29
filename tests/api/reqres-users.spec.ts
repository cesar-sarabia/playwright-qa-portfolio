import { expect, test } from '@playwright/test';

const reqresApiKey = process.env.REQRES_API_KEY;

test.describe('ReqRes API', () => {
  test.skip(!reqresApiKey, 'Set REQRES_API_KEY to run ReqRes tests.');

  test('gets users and validates the response shape', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users?page=2', {
      headers: {
        'x-api-key': reqresApiKey ?? ''
      }
    });
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.page).toBe(2);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data[0]).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        email: expect.stringContaining('@')
      })
    );
  });

  test('creates a user and validates status code and payload', async ({ request }) => {
    const response = await request.post('https://reqres.in/api/users', {
      headers: {
        'x-api-key': reqresApiKey ?? ''
      },
      data: {
        name: 'Cesar Sarabia',
        job: 'QA Automation Engineer'
      }
    });
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.name).toBe('Cesar Sarabia');
    expect(body.job).toBe('QA Automation Engineer');
    expect(body.id).toBeTruthy();
    expect(body.createdAt).toBeTruthy();
  });
});
