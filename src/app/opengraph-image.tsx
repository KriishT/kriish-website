import { shareCard } from "@/components/share-card";
export const alt = "Kriish Tiwari · Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return shareCard(
    "Software engineer",
    "Products, research instruments and desktop tools.",
  );
}
