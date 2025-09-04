'use server'

import Image from "next/image";

export default async function Home() {

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/envs`, {
    cache: 'no-store', // sempre pega valor atualizado
  });
  const dados = await res.json();

  console.log(dados)

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1>Hello World</h1>
      {JSON.stringify(dados, null, 2)}
    </div>
  );
}
