import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import { getWeather } from "@/lib/weather";

export async function GET(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  try {
    const weather = await getWeather({
      lat: lat ? Number(lat) : user.location?.lat,
      lon: lon ? Number(lon) : user.location?.lon,
      city: user.location?.city
    });
    return NextResponse.json(weather);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
