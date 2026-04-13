import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <div className="max-w-xl rounded-3xl border border-amber-200 bg-amber-50/70 px-8 py-12 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
          Error 404
        </p>
        <h1 className="mt-4 text-4xl font-light text-amber-950 sm:text-6xl">
          Pagina non trovata
        </h1>
        <p className="mt-4 text-base leading-7 text-amber-900/80">
          L'indirizzo che hai aperto non esiste oppure e stato spostato.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-amber-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
        >
          Torna alla home
        </Link>
      </div>
    </section>
  );
}
