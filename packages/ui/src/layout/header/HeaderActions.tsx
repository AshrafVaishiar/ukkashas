import { Search, ShoppingBag } from "lucide-react";

export function HeaderActions() {
  return (
    <div className="flex items-center gap-8">
      <Search
        size={22}
        className="cursor-pointer text-[#C8A96A]"
      />

      <ShoppingBag
        size={22}
        className="cursor-pointer text-[#C8A96A]"
      />
    </div>
  );
}