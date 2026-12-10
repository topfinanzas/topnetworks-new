import { Archivo } from "next/font/google";
import HomePage from "@/components/home/HomePage";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export default function Home() {
  return (
    <div className={archivo.variable}>
      <HomePage />
    </div>
  );
}
