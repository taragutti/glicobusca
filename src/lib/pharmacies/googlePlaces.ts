import { Pharmacy } from "@/lib/types";

type GooglePlace = {
  place_id: string;
  name: string;
  vicinity?: string;
  rating?: number;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
};

function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const earth = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return earth * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function searchNearbyPharmacies(lat?: number, lng?: number, q = "farmacia"): Promise<Pharmacy[]> {
  if (!lat || !lng) return [];

  if (process.env.GOOGLE_MAPS_API_KEY) {
    const url = new URL("https://maps.googleapis.com/maps/api/place/nearbysearch/json");
    url.searchParams.set("location", `${lat},${lng}`);
    url.searchParams.set("radius", "5000");
    url.searchParams.set("type", "pharmacy");
    url.searchParams.set("keyword", q || "farmacia drogaria");
    url.searchParams.set("key", process.env.GOOGLE_MAPS_API_KEY);
    const response = await fetch(url, { next: { revalidate: 1800 } });
    const data = await response.json();
    return ((data.results ?? []) as GooglePlace[]).slice(0, 8).map((place) => ({
      id: place.place_id,
      googlePlaceId: place.place_id,
      name: place.name,
      address: place.vicinity ?? "Endereco nao informado",
      rating: place.rating,
      lat: place.geometry.location.lat,
      lng: place.geometry.location.lng,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${place.geometry.location.lat},${place.geometry.location.lng}&query_place_id=${place.place_id}`,
      distanceKm: Number(distanceKm(lat, lng, place.geometry.location.lat, place.geometry.location.lng).toFixed(1)),
    }));
  }

  const mock = [
    { name: "Drogaria Central", dLat: 0.006, dLng: -0.004, rating: 4.4 },
    { name: "Farmacia Saude Popular", dLat: -0.004, dLng: 0.007, rating: 4.2 },
    { name: "Drogaria do Bairro", dLat: 0.011, dLng: 0.01, rating: 4.6 },
  ];

  return mock.map((item, index) => {
    const placeLat = lat + item.dLat;
    const placeLng = lng + item.dLng;
    return {
      id: `mock-pharmacy-${index}`,
      name: item.name,
      address: "Endereco aproximado via mock local",
      rating: item.rating,
      lat: placeLat,
      lng: placeLng,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${placeLat},${placeLng}`,
      distanceKm: Number(distanceKm(lat, lng, placeLat, placeLng).toFixed(1)),
    };
  });
}
