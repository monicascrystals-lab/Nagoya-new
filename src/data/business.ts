export const business = {
  name: 'Nagoya Restaurant',
  address: '49 2nd Avenue, Westdene, Bloemfontein, South Africa',
  telephone: '051 448 9919',
  alternateTelephone: '083 252 5237' as string | null,
  openingHours: [
    { days: 'Monday – Saturday', hours: '11:00–21:00', confirmed: false },
    { days: 'Sunday', hours: '11:00–20:00', confirmed: false },
  ],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=49+2nd+Avenue%2C+Westdene%2C+Bloemfontein%2C+South+Africa',
}
