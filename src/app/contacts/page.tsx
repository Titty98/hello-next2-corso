import { dancingScript } from "@/app/fonts";

export default function Contacts() {
  return (
    <div className="page">

        <h1 className={`${dancingScript.className} my-5 text-5xl font-bold text-pink-600`}>Contatti</h1>

            <button className="rounded-circle rounded-lg border border-pink-500 bg-white p-2 transition-all duration-500 hover:bg-pink-300 cursor-pointer">
            Click!
            </button>
    </div>
  );
}
