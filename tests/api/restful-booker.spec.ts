import { expect, test } from '@playwright/test';
import { bookingPayload } from '../../fixtures/test-data';
import { createBooking, createBookingAuthToken } from '../../utils/apiClient';

test.describe('Restful Booker API', () => {
  test('creates a booking and validates the response contract', async ({ request }) => {
    const body = await createBooking(request, bookingPayload);

    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toMatchObject(bookingPayload);
  });

  test('creates and retrieves a booking by id', async ({ request }) => {
    const createdBooking = await createBooking(request, bookingPayload);

    const response = await request.get(
      `https://restful-booker.herokuapp.com/booking/${createdBooking.bookingid}`
    );
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.firstname).toBe(bookingPayload.firstname);
    expect(body.lastname).toBe(bookingPayload.lastname);
    expect(body.bookingdates.checkin).toBe(bookingPayload.bookingdates.checkin);
  });

  test('generates an auth token for protected booking operations', async ({ request }) => {
    const token = await createBookingAuthToken(request);

    expect(token.length).toBeGreaterThan(10);
  });
});
