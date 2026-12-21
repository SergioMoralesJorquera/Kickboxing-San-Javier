// Files in public/ need the deployment prefix even when rendered by next/image.
export function publicAsset(path: `/${string}`) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

export const clubLogo = publicAsset("/logo-kickboxing-san-javier.png");
