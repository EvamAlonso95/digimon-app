import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export const SearchPage = () => {
  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            // ref={inputRef}
            placeholder="Search your favorites digimons"
            className="pl-12 h-12 text-lg bg-white"
            // onKeyDown={handleKeyDown}
            // defaultValue={searchParams.get("name") ?? ""}
          />
        </div>
      </div>
    </>
  );
};
