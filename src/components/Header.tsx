"use client";
import React from "react";

type HeaderProps = {
  onSearch?: (keyword: string) => void;
};

export default function Header({ onSearch }: HeaderProps) {
  const [keyword, setKeyword] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(keyword);
  };

  return (
    <header className="w-full bg-[#131921] text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-2 flex items-center gap-4">
        <div className="flex items-center gap-2 min-w-[110px]">
          <div className="text-[22px] font-bold leading-none">amazon</div>
          <span className="text-[10px] bg-[#232F3E] px-1 py-[2px] rounded">クローン</span>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 hidden md:flex">
          <div className="flex w-full">
            <input
              aria-label="検索"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="flex-1 h-10 rounded-l-md px-3 text-black outline-none"
              placeholder="Amazon.co.jp を検索"
            />
            <button
              type="submit"
              className="h-10 px-4 bg-[#febd69] text-black rounded-r-md font-medium"
            >
              検索
            </button>
          </div>
        </form>

        <div className="flex items-center gap-6 text-xs md:text-sm">
          <div className="cursor-pointer leading-tight">
            <div className="text-gray-300">こんにちは, ログイン</div>
            <div className="font-bold">アカウント&リスト</div>
          </div>
          <div className="cursor-pointer leading-tight hidden sm:block">
            <div className="text-gray-300">返品もこちら</div>
            <div className="font-bold">注文履歴</div>
          </div>
          <div className="cursor-pointer font-bold">カート(0)</div>
        </div>
      </div>
      <div className="bg-[#232F3E] text-sm">
        <div className="mx-auto max-w-[1200px] px-4 py-2 flex items-center gap-4 overflow-x-auto whitespace-nowrap">
          <span className="font-medium">すべて</span>
          <span>Amazonランキング</span>
          <span>新着</span>
          <span>売れ筋</span>
          <span>Prime Video</span>
          <span>本</span>
          <span>家電</span>
          <span>おもちゃ</span>
          <span>ファッション</span>
          <span>食品&飲料</span>
        </div>
      </div>
    </header>
  );
}


