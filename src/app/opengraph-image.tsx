import {
  generateOgImage,
  ogImageContentType,
  ogImageSize,
} from '@/lib/og-image';

export const runtime = 'nodejs';
export const alt =
  'Amresh Chaurasiya — Forward Deployed Engineer at Stealth Startup';
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpenGraphImage() {
  return generateOgImage();
}
