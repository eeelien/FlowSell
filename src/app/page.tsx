import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md">
        <div className="text-6xl mb-4">🏪</div>
        <h1 className="text-4xl font-bold text-emerald-700 mb-2">FlowSell</h1>
        <p className="text-xl text-gray-600 mb-2">Ordena y vende sin esfuerzo</p>
        <p className="text-gray-400 mb-8">Agentes de IA que atienden, venden y cobran por ti — pagos vía Stellar USDC</p>
        <div className="flex flex-col gap-3">
          <Link href="/setup" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-4 font-semibold transition-colors">
            🏪 Soy emprendedor — configurar mi tienda
          </Link>
          <Link href="/chat" className="bg-white hover:bg-gray-50 text-emerald-700 border border-emerald-200 rounded-xl py-4 font-semibold transition-colors">
            💬 Soy cliente — explorar productos
          </Link>
        </div>
        <p className="text-xs text-gray-300 mt-8">Built for Stellar Agents Hackathon 2026 · Powered by x402</p>
      </div>
    </div>
  )
}
