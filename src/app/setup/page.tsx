'use client'
import { useEffect, useState } from 'react'

interface Product { id: number; name: string; description: string; price: number; stock: number; image_url: string }

export default function SetupPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', image_url: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => { fetchProducts() }, [])

  async function fetchProducts() {
    const res = await fetch('/api/products')
    setProducts(await res.json())
  }

  async function addProduct(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, price: parseFloat(form.price), stock: parseInt(form.stock) })
    })
    setForm({ name: '', description: '', price: '', stock: '', image_url: '' })
    await fetchProducts()
    setLoading(false)
  }

  async function deleteProduct(id: number) {
    await fetch(`/api/products?id=${id}`, { method: 'DELETE' })
    await fetchProducts()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-emerald-700">🏪 FlowSell</h1>
          <p className="text-gray-500 mt-1">Configura tu catálogo de productos</p>
        </div>

        <form onSubmit={addProduct} className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="font-semibold text-gray-700 mb-4">Agregar producto</h2>
          <div className="grid grid-cols-2 gap-3">
            <input required placeholder="Nombre" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              className="col-span-2 border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
            <textarea placeholder="Descripción" value={form.description} onChange={e => setForm({...form, description: e.target.value})}
              className="col-span-2 border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 resize-none" rows={2} />
            <input required type="number" placeholder="Precio ($)" value={form.price} onChange={e => setForm({...form, price: e.target.value})}
              className="border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
            <input required type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})}
              className="border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
            <input placeholder="URL de imagen (opcional)" value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})}
              className="col-span-2 border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
          </div>
          <button type="submit" disabled={loading}
            className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg py-3 font-medium transition-colors disabled:opacity-50">
            {loading ? 'Agregando...' : '+ Agregar producto'}
          </button>
        </form>

        <div className="space-y-3">
          {products.length === 0 && <p className="text-center text-gray-400 py-8">No hay productos aún. ¡Agrega el primero!</p>}
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
              {p.image_url && <img src={p.image_url} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />}
              {!p.image_url && <div className="w-16 h-16 rounded-xl bg-emerald-100 flex items-center justify-center text-2xl">📦</div>}
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{p.name}</p>
                <p className="text-sm text-gray-500">{p.description}</p>
                <div className="flex gap-3 mt-1">
                  <span className="text-emerald-600 font-bold">${p.price}</span>
                  <span className="text-gray-400 text-sm">{p.stock} en stock</span>
                </div>
              </div>
              <button onClick={() => deleteProduct(p.id)} className="text-red-400 hover:text-red-600 p-2">🗑</button>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <a href="/chat" className="inline-block bg-teal-500 hover:bg-teal-600 text-white rounded-lg px-6 py-3 font-medium transition-colors">
            Ver demo del chat →
          </a>
        </div>
      </div>
    </div>
  )
}
