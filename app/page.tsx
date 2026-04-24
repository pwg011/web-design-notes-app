import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="flex items-center justify-between px-6 py-5">
        <h2 className="text-xl font-bold text-gray-900">
          Web Design Notes
        </h2>

        <div className="flex gap-3">
          <button className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            Log in
          </button>
          <button className="rounded-lg bg-black px-4 py-2 text-sm text-white hover:bg-gray-800">
            Sign up
          </button>
        </div>
      </nav>

      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="max-w-2xl text-4xl font-bold text-gray-900 md:text-5xl">
          Save the web design ideas you want to learn from.
        </h1>

        <p className="mt-5 max-w-xl text-gray-600">
          Collect websites, layouts, color ideas, fonts, buttons, dashboards, and notes in one organized place.
        </p>

        <Link
  href="/dashboard"
  className="mt-8 inline-block rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800"
>
  Start saving ideas
</Link>
      </section>
    </main>
  );
}