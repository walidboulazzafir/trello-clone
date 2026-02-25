import React from "react";

function Header() {
  return (
    <header className="h-12 w-full border-b border-[#30363d] bg-[#010409] text-[#c9d1d9] flex flex-row justify-between px-4 items-center">
      <div className="left flex items-center">
        <h1 className="font-semibold tracking-wide text-sm">Trello clone</h1>
      </div>

      <div className="right flex items-center space-x-4">
        <span className="text-sm text-gray-400">Remote dev</span>
        <img
          className="rounded-full border border-[#30363d]"
          src="https://placehold.co/28x28"
          alt="User avatar"
        />
      </div>
    </header>
  );
}

export default Header;