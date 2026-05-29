import { APIRequestContext, expect } from '@playwright/test';

export async function createBooking(request: APIRequestContext, payload: object) {
  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: payload
  });

  expect(response.status()).toBe(200);
  return response.json();
}

export async function createBookingAuthToken(request: APIRequestContext) {
  const response = await request.post('https://restful-booker.herokuapp.com/auth', {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.token).toBeTruthy();
  return body.token as string;
}
