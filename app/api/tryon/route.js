import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import Outfit from "@/models/Outfit";

// Real virtual try-on needs an image-generation/compositing model (e.g. a
// garment-transfer diffusion model or a paid API). That's out of scope for
// a free local setup, so this returns a clear, honest placeholder instead
// of pretending to generate an image. Swap the TODO below for a real
// provider call when you have one.
export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;

  const { outfitId } = await req.json();
  const outfit = await Outfit.findOne({ _id: outfitId, user: user._id });
  if (!outfit) {
    return NextResponse.json({ error: "Outfit not found." }, { status: 404 });
  }

  // Simulate generation latency so the loading UI has something to show.
  await new Promise((r) => setTimeout(r, 900));

  // TODO: replace with a real call, e.g.:
  // const image = await callTryOnProvider(user.personalDetails.profilePicture, outfit.items);
  return NextResponse.json({
    ok: true,
    note:
      "Virtual try-on preview isn't wired to a real image model yet — plug a garment-transfer API into /api/tryon to generate an actual composited photo here."
  });
}
