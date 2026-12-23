import Link from "next/link";

export default function NotFoundBarberShop() {
  return (
    <main className="flex flex-col justify-center items-center gap-6">
      <h1 className="text-9xl text-secondary font-extrabold">404</h1>
      <h2 className="text-4xl text-black">Essa barbearia não existe</h2>

      <Link href="/catalogo">
        <button className="bg-secondary p-4 rounded-md text-2xl text-surface hover:bg-hover-secondary cursor-pointer">
          Voltar para o Catálogo
        </button>
      </Link>
    </main>
  );
}
