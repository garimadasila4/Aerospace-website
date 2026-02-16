import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl font-light tracking-[0.2em] text-white mb-4">
        Page Not Found
      </h1>
      <p className="text-muted text-sm tracking-widest mb-8">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="px-8 py-3 text-sm tracking-[0.2em] uppercase border border-white text-white hover:bg-white hover:text-background transition-all duration-300"
      >
        Go Home
      </Link>
    </div>
  );
}
