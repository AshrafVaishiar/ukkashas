export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1
          className="text-6xl font-bold"
          style={{ fontFamily: "var(--font-heading)", color: "var(--gold)" }}
        >
          Ukkasha&apos;s
        </h1>

        <p className="mt-4 text-lg text-neutral-400">
          Discover Your Signature Scent
        </p>
      </div>
    </main>
  );
}