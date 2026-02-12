import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Favorite from '@/models/Favorite';

export async function GET() {
  try {
    await dbConnect();
    const favorites = await Favorite.find({}).sort({ createdAt: -1 });
    return NextResponse.json(favorites);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const { animeId, title, image, type, rating, action } = body;

    if (action === 'delete') {
      await Favorite.findOneAndDelete({ animeId });
      return NextResponse.json({ message: 'Removed from favorites' });
    }

    const favorite = await Favorite.findOneAndUpdate(
      { animeId },
      { animeId, title, image, type, rating },
      { upsert: true, new: true }
    );

    return NextResponse.json(favorite);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
