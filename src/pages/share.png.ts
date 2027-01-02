import { site } from "@/data/site"
import { sharePicture } from "@/lib/share"

export const GET = () =>
  sharePicture({
    label: site.name,
    text: site.tagline,
    left: "Engineer and designer in Mumbai",
  })
