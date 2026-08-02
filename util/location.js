export function getMapPreview(lat, lng) {
  const imagePreviewUrl =
    `https://staticmap.openstreetmap.de/staticmap.php?` +
    `center=${lat},${lng}` +
    `&zoom=14` +
    `&size=400x200` +
    `&markers=${lat},${lng},red`;
  return imagePreviewUrl;
}
