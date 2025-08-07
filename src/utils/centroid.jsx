export function getCentroid(coords) {
  let lat = 0, lng = 0;
  coords.forEach(([x, y]) => {
    lat += x;
    lng += y;
  });

  return [lat / coords.length, lng / coords.length];
}
