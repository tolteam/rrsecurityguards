import GapArticlePage, { gapMetadata } from "@/components/GapArticlePage";
import { GUARD_CARD_ARTICLE as ARTICLE } from "@/data/gap-articles";

export const metadata = gapMetadata(ARTICLE);

export default function Page() {
  return <GapArticlePage article={ARTICLE} />;
}
