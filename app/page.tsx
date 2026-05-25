import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-5xl font-bold mb-10">
        Welcome
      </h1>

      <p className="text-zinc-300">
        We are doing practices on this one! Stay Tuned
      </p>

      <p className="text-zinc-300 font-bold mt-10">
        This is the first page where I will be introducing things
      </p>

      
        <button className="mt-7 px-10 py-3 bg-white text-black rounded-lg">
      <Link href="/about" className="w-full h-full block">
        Click Here For More!
      </Link>
        </button>
    </main>
  );
}
