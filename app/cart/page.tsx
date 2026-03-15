"use client"

import { useCart } from "@/context/CartContext"
import Image from "next/image"
import Link from "next/link"

export default function CartPage() {
  const { items, removeItem } = useCart()
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (!items.length) {
    return (
      <section
        className="
        max-w-3xl
        mx-auto
        bg-white
        rounded-xl
        shadow-sm
        p-8
        text-center
        "
      >
        <h1 className="text-3xl font-bold text-(--primary)">Your Cart</h1>
        <p className="mt-3 text-gray-600">Your cart is still empty.</p>
        <Link
          href="/products"
          className="
          inline-block
          mt-6
          px-5
          py-2
          rounded-lg
          font-medium
          text-white
          bg-(--primary)
          hover:brightness-110
          transition
          shadow-sm
          "
        >
          Start Shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white">Your Cart</h1>
      <p className="mt-2 text-slate-200">Review your items before checkout</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="
              flex
              items-center
              justify-between
              gap-4
              rounded-xl
              border
              border-slate-200
              bg-white
              p-4
              shadow-sm
              "
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-20 w-20 items-center justify-center rounded-lg border bg-slate-50">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={80}
                    height={80}
                    className="h-16 w-16 object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-slate-800">{item.title}</h2>
                  <p className="mt-1 text-sm text-gray-500">Qty: {item.quantity}</p>
                  <p className="mt-1 text-sm font-semibold text-(--primary)">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="
                rounded-md
                border
                border-red-200
                px-3
                py-1.5
                text-sm
                font-medium
                text-red-600
                transition
                hover:bg-red-50
                "
              >
                Remove 1
              </button>
            </article>
          ))}
        </div>

        <aside
          className="
          h-fit
          rounded-xl
          bg-white
          p-6
          shadow-sm
          "
        >
          <h2 className="text-xl font-bold text-slate-800">Summary</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p className="flex items-center justify-between">
              <span>Items</span>
              <span className="font-semibold text-slate-800">{totalItems}</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-800">${subtotal.toFixed(2)}</span>
            </p>
          </div>

          <button
            className="
            mt-6
            w-full
            rounded-lg
            bg-(--primary)
            px-4
            py-2.5
            font-semibold
            text-white
            transition
            hover:brightness-110
            "
          >
            Checkout
          </button>
        </aside>
      </div>
    </section>
  )
}