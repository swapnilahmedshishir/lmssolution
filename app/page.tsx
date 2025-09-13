import { ThemeToogle } from "@/components/ui/themeToggle";
import Image from "next/image";

export default function Home() {
  return (
    <div className="text-3xl text-amber-800">
      Hi this is my first next.js project <ThemeToogle />
    </div>
  );
}
