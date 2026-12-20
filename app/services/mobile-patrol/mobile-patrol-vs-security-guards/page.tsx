import GapArticlePage, { gapMetadata } from "@/components/GapArticlePage";
import { MOBILE_PATROL_ARTICLE as ARTICLE } from "@/data/gap-articles";

export const metadata = gapMetadata(ARTICLE);

export default function Page() {
  return <GapArticlePage article={ARTICLE} />;
}
