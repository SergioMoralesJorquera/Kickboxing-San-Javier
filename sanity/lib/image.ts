import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityConfig } from "./client";

const builder = createImageUrlBuilder(sanityConfig);

export function urlFor(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source);
}
