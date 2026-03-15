import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6 items-center justify-center h-full">
      <h1 className="text-8xl text-white font-bold">Welcome to AlproShop</h1>

      <Link
        href="/products"
        className="rounded-full bg-white px-8 py-4 text-2xl font-semibold text-black shadow-lg transition duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-gray-200"
      >
        Browse Products
      </Link>
    </div>
  );
}
