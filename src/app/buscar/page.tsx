import { Suspense } from "react";
import { ResultsClient } from "./results-client";

export default async function BuscarPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const q = params.q || "";

  return (
    <Suspense fallback={<main className="p-8">Carregando resultados...</main>}>
      <ResultsClient query={q} />
    </Suspense>
  );
}
