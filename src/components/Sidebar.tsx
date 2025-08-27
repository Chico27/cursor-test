import React from "react";

const CATEGORIES = [
  "すべてのカテゴリー",
  "Amazonデバイス・アクセサリ",
  "家電&カメラ",
  "本",
  "パソコン・周辺機器",
  "ゲーム",
  "おもちゃ",
  "ファッション",
  "スポーツ&アウトドア",
  "食品・飲料・お酒",
  "ドラッグストア",
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-[240px] shrink-0">
      <div className="bg-white rounded-md border border-gray-200">
        <div className="px-4 py-3 text-sm font-bold border-b">すべてのカテゴリー</div>
        <nav className="p-2 text-sm">
          <ul className="space-y-1">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <a className="block px-3 py-2 rounded hover:bg-gray-100 cursor-pointer">{c}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}


