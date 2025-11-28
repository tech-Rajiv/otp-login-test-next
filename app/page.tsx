import Image from "next/image";
import OtpComp from "./components/OtpComp";
import OtpScreen from "./screens/OtpScreen";

export default function Home() {
  return (
    <main className="flex justify-center py-5">
      <OtpScreen />
    </main>
  );
}
