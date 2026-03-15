"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/context/CartContext"

const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
]

export function Navbar() {
  const { items } = useCart()
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-3xl font-bold text-(--primary) hover:opacity-80 transition-opacity"
        >
          AlproShop
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/")
            return (
              <Link
                key={href}
                href={href}
                className={[
                  "transition-colors hover:text-(--primary)",
                  "text-[1.1rem]",
                  isActive
                    ? "text-(--primary) border-b-2 border-(--primary) pb-0.5"
                    : "text-gray-600",
                ].join(" ")}
              >
                {label}
              </Link>
            )
          })}

          <Link
            href="/cart"
            className="relative flex items-center gap-2 bg-(--primary) text-white px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
          >
            <ShoppingCart size={24} />
            <span className="text-[1.1rem]">Cart</span>
            {items.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {items.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}
