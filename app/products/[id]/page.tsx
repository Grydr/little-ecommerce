"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useProduct } from "@/hooks/useProduct";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { CircleX, MessageCircleMore, Star } from "lucide-react";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { data } = useProduct(id as string);
  const { addItem } = useCart();
  const router = useRouter();

  if (!data) return <div>Loading...</div>;

  return (
    <div
      className="
      relative
      max-w-6xl
      mx-auto
      grid
      md:grid-cols-2
      gap-10
      bg-white
      p-8
      rounded-xl
      shadow-sm
      "
    >
      <button
        onClick={() => router.push("/products")}
        className="absolute right-4 top-4 px-3 py-1"
      >
        <CircleX size={30} className="transition hover:scale-110 hover:text-red-500 duration-200"/>
      </button>

      <div className="flex justify-center">
        <Image
          src={data.image}
          alt={data.title}
          width={320}
          height={320}
          className="h-80 object-contain"
        />
      </div>

      <div>
        <h1 className="text-2xl font-bold">{data.title}</h1>

        <p className="text-gray-600 mt-4">{data.description}</p>

        <p
          className="
          mt-6
          text-3xl
          font-bold
          text-(--primary)
          "
        >
          ${data.price}
        </p>

        <div className="mt-6">
          <Button
            onClick={() =>
              addItem({
                id: data.id,
                title: data.title,
                price: data.price,
                image: data.image,
                quantity: 1,
              })
            }
          >
            Add to Cart
          </Button>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <button className="flex gap-2">
            <MessageCircleMore size={28} />
            <span>Chat Seller</span>
          </button>
          <button className="flex gap-2">
            <Star size={28} />
            <span>Rate</span>
          </button>
        </div>
      </div>
    </div>
  );
}
