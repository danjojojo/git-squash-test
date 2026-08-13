import { TestimonialCarousel } from "@/components/client/section/TestimonialCarousel";
import type { TestimonialCarouselSectionProps } from "@/types/sections/testimonial-carousel.types";

export function TestimonialCarouselSection({
  data,
}: TestimonialCarouselSectionProps) {
  return <TestimonialCarousel data={data} />;
}
