export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <footer lang="fr" className="bg-green-800 px-6 py-10 text-center text-white">
        <p className="text-2xl font-semibold">Contactez-nous</p>
        <p className="mt-2 text-lg">+34 613 26 26 77</p>
        <div className="mt-6 flex flex-col items-center gap-4">
          <a
            href="tel:+34613262677"
            className="w-64 rounded-full bg-white py-3 font-bold text-green-800"
          >
            📞 Appeler
          </a>
          <a
            href="https://wa.me/34613262677"
            className="w-64 rounded-full bg-green-500 py-3 font-bold text-white"
          >
            💬 WhatsApp
          </a>
        </div>
      </footer>
    </>
  );
}
