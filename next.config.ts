import type { NextConfig } from 'next';

const config: NextConfig = {
  // Les photos sont réduites et converties toutes seules, même très lourdes.
  images: { formats: ['image/webp'] }
};

export default config;
