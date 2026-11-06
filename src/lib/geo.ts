/** Great-circle distance in km (haversine). */
export function km(a: [number, number], b: [number, number]): number {
  const R = 6371;
  const toR = Math.PI / 180;
  const dLat = (b[0] - a[0]) * toR;
  const dLng = (b[1] - a[1]) * toR;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * toR) * Math.cos(b[0] * toR) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** "1.9 km" under 10 km, "69 km" above. */
export function kmLabel(d: number): string {
  return (d < 10 ? d.toFixed(1) : String(Math.round(d))) + ' km';
}

/**
 * Mercator projection fitted to the 350 x 420 map of Greece in src/components/GreeceMap.tsx
 * (same scale and translate as the outline was drawn with).
 */
export function project(lat: number, lng: number): [number, number] {
  const s = 2202.1218452416447;
  const tx = -745.1257861635215;
  const ty = 1811.6206852748371;
  return [s * (lng * Math.PI) / 180 + tx, -s * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) + ty];
}

export function formatCoord(v: number, pos: string, neg: string): string {
  return Math.abs(v).toFixed(4) + '° ' + (v >= 0 ? pos : neg);
}
