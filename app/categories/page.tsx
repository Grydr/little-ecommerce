"use client"

import { useCategories } from "@/hooks/useCategories"
import Link from "next/link"

export default function CategoriesPage() {
  const { data } = useCategories() as { data: string[] | undefined }

  return (
    <section
      className="
      max-w-6xl
      mx-auto
      bg-white
      rounded-xl
      shadow-sm
      p-8
      "
    >
      <h1 className="text-3xl font-bold text-(--primary)">Categories</h1>
      <p className="mt-2 text-gray-600">Browse products by category</p>

      <ul
        className="
        mt-6
        grid
        grid-cols-[repeat(auto-fit,minmax(180px,1fr))]
        gap-4
        "
      >
        {data?.map((category) => (
          <li key={category}>
            <Link
              href="/products"
              className="
              block
              rounded-lg
              border
              border-slate-200
              bg-slate-50
              px-4
              py-3
              text-base
              font-semibold
              capitalize
              text-slate-700
              transition
              hover:-translate-y-0.5
              hover:border-(--secondary)
              hover:bg-white
              hover:shadow-sm
              "
            >
              {category}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}