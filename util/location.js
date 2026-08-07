export function getMapPreview(lat, lng) {
  const imagePreviewUrl =
    `https://staticmap.openstreetmap.de/staticmap.php?` +
    `center=${lat},${lng}` +
    `&zoom=14` +
    `&size=400x200` +
    `&markers=${lat},${lng},red`;
  return imagePreviewUrl;
}

export async function getAddress(lat, lng) {
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=YOUR_API_KEY`;
  const response = fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch address!");
  }

  const data = (await response).json();
  const address = data.results[0].formatted_address;

  return address;
}
