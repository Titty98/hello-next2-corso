import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Gadget } from "../../../../model/gadget";
import {data} from "autoprefixer";
import {error} from "next/dist/build/output/log";

const API = "https://my-json-server.typicode.com/training-api/next-course-gadgets/gadgets";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  let product: Gadget;

  try {
    const { data } = await axios.get<Gadget>(`${API}/${id}`);
    product = data;
  } catch {
    notFound();
  }

  return (
    <div className="page">
      <h1 className="mt-8 text-center text-5xl font-thin text-emerald-500">{product.title}</h1>
      <p className="mt-4 max-w-2xl text-center text-emerald-900">{product.description}</p>
      <Image
        src={product.image}
        alt={product.title}
        width={300}
        height={300}
        className="mt-6"
      />
      <Link
        href="/catalog"
        className="mt-4 inline-block rounded-lg border border-emerald-500 p-2 transition-all duration-500 hover:bg-emerald-300 hover:text-white"
      >
        Back
      </Link>
    </div>
  );
}
