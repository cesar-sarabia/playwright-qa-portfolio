export const users = {
  validLogin: {
    username: 'tomsmith',
    password: 'SuperSecretPassword!'
  },
  invalidLogin: {
    username: 'locked_user',
    password: 'wrong-password'
  }
};

export const bookingPayload = {
  firstname: 'Cesar',
  lastname: 'Sarabia',
  totalprice: 250,
  depositpaid: true,
  bookingdates: {
    checkin: '2026-06-01',
    checkout: '2026-06-10'
  },
  additionalneeds: 'Breakfast'
};
