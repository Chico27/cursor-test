import React from "react";

export default function Footer() {
  return (
    <footer className="mt-10 bg-[#232F3E] text-gray-200 text-sm">
      <div className="mx-auto max-w-[1200px] px-4 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
        <div>
          <div className="font-bold mb-2">知りたいこと</div>
          <ul className="space-y-1">
            <li className="hover:underline cursor-pointer">配送について</li>
            <li className="hover:underline cursor-pointer">返品・交換</li>
            <li className="hover:underline cursor-pointer">ヘルプ</li>
          </ul>
        </div>
        <div>
          <div className="font-bold mb-2">ショッピング</div>
          <ul className="space-y-1">
            <li className="hover:underline cursor-pointer">ギフト券</li>
            <li className="hover:underline cursor-pointer">タイムセール</li>
            <li className="hover:underline cursor-pointer">ランキング</li>
          </ul>
        </div>
        <div>
          <div className="font-bold mb-2">ビジネス</div>
          <ul className="space-y-1">
            <li className="hover:underline cursor-pointer">法人向け</li>
            <li className="hover:underline cursor-pointer">パートナー</li>
          </ul>
        </div>
        <div>
          <div className="font-bold mb-2">Amazonについて</div>
          <ul className="space-y-1">
            <li className="hover:underline cursor-pointer">採用情報</li>
            <li className="hover:underline cursor-pointer">プレスリリース</li>
          </ul>
        </div>
      </div>
      <div className="bg-[#131921] py-4 text-center text-xs">© Amazon Clone UI</div>
    </footer>
  );
}


