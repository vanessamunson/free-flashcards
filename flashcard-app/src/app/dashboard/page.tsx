import { Search, PlusIcon, StretchHorizontal } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-12 w-full">
      <h1 
        className="
        bg-[linear-gradient(1deg,rgba(255,255,255,1)_0%,rgba(255,248,232,1)_100%)] 
        bg-clip-text 
        text-transparent
        text-[48px]
        font-bold
      ">
        Welcome
      </h1>

      <section className="w-full space-y-8">
        <div className="flex gap-8">
          <div className="flex items-center text-sm rounded flex-1">
            <button className="bg-neutral-800 hover:bg-neutral-900 rounded-tl rounded-bl hover:cursor-pointer">
              <Search className="w-5 h-5 m-2" color="#FCF0D4" />
            </button>
            <input className="w-full py-2 px-4 bg-[#FFFBEB] text-neutral-600 rounded-tr rounded-br" placeholder="Search for a set..." />
          </div>

          <button className="flex items-center gap-2 bg-emerald-600 px-4 rounded hover:bg-emerald-700 hover:cursor-pointer">
            <PlusIcon className="w-5 h-5" />
            New Set
          </button>
        </div>

        <div className="bg-[#FFFBEB] text-gray-400 shadow-lg text-sm flex flex-col justify-center items-center gap-2 p-8 rounded">
          <StretchHorizontal className="w-8 h-8" />
          No sets to show.
        </div>
      </section>
    </div>
  );
}