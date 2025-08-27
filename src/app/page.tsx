import Sidebar from "../components/Sidebar";
import RankingGrid from "../components/RankingGrid";
import { newGameReleases, homeKitchenNew } from "../mocks/products";

export default function Home() {
  return (
    <div className="flex gap-6">
      <Sidebar />
      <div className="flex-1 space-y-8">
        <div className="bg-white rounded-md border border-gray-200 p-4">
          <div className="text-2xl font-bold">新着ランキング</div>
          <div className="text-sm text-gray-600">新着のおすすめやリリースのベストセラーをチェック</div>
        </div>
        <RankingGrid title="ゲームの最新リリース" products={newGameReleases} />
        <RankingGrid title="ホーム&キッチンの最新リリース" products={homeKitchenNew} />
      </div>
    </div>
  );
}
