import mongoose from 'mongoose';

const FavoriteSchema = new mongoose.Schema({
  animeId: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  image: {
    type: String,
  },
  type: {
    type: String,
  },
  rating: {
    type: Number,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Favorite || mongoose.model('Favorite', FavoriteSchema);
