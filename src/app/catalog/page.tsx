import { dancingScript } from "@/app/fonts";
import Link from "next/link";
import axios from "axios";
import Image from "next/image";
import { Gadget } from "../../../model/gadget";

const API = "https://my-json-server.typicode.com/training-api/next-course-gadgets/gadgets";

export default async function CatalogPage() {
  const { data } = await axios.get<Gadget[]>(API);

  return (
    <div className="page">
      <h1 className={`${dancingScript.className} my-5 text-5xl font-bold text-emerald-500`}>
        Catalogo Prodotti
      </h1>
      <div className="mb-4 grid grid-cols-3 gap-4 text-sm text-emerald-700">
        {data.map((item) => (
          <Link key={item.id} className="flex justify-center" href={`/catalog/${item.id}`}>
                  <Image src={item.image} alt={item.title} width={300} height={300} />
          </Link>
        ))}
      </div>
      <div className="inline-block rounded-lg border border-emerald-500 p-2 transition-all duration-500 hover:bg-emerald-300 hover:text-white cursor-pointer">
        Go to Product!
      </div>
    </div>
  );
}
