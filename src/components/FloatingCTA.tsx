import { TEL_URL } from "@/lib/site-data";
import { PhoneIcon } from "./icons";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-4 inset-x-0 z-50 md:hidden px-4">
      <div className="max-w-md mx-auto">
        <a href={TEL_URL} className="w-full bg-gold text-black rounded-full py-3 px-4 flex items-center justify-center gap-2 font-bold shadow-xl">
          <PhoneIcon className="h-5 w-5" /> اتصل
        </a>
      </div>
    </div>
  );
}
