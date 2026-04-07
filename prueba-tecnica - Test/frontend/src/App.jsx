import { useEffect, useState } from 'react'
import axios from 'axios'
import { ShoppingCart, Plus, Trash2, X, AlertTriangle } from 'lucide-react'

const API = 'http://127.0.0.1:8000'

export default function App() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [selected, setSelected] = useState(null)
  const [editName, setEditName] = useState('')
  const [editPrice, setEditPrice] = useState('')
  const [toDelete, setToDelete] = useState(null)

  const fetchProducts = () => {
    axios.get(`${API}/products`).then(r => setProducts(r.data))
  }

  useEffect(() => { fetchProducts() }, [])

  const openModal = (p) => {
    setSelected(p)
    setEditName(p.name)
    setEditPrice(p.price)
  }

  const closeModal = () => setSelected(null)

  const handleAdd = async () => {
    if (!name || !price) return
    await axios.post(`${API}/products`, { name, price: parseFloat(price) })
    setName(''); setPrice('')
    fetchProducts()
  }

  const handleUpdate = async () => {
    if (!editName || !editPrice) return
    await axios.put(`${API}/products/${selected.id}`, {
      name: editName,
      price: parseFloat(editPrice)
    })
    closeModal()
    fetchProducts()
  }

  const askDelete = (e, p) => {
    e.stopPropagation()
    setToDelete(p)
  }

  const confirmDelete = async () => {
    await axios.delete(`${API}/products/${toDelete.id}`)
    setToDelete(null)
    fetchProducts()
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 max-w-3xl mx-auto">

      <div className="flex items-center gap-3 mb-8">
        <div className="bg-blue-600 text-white p-2 rounded-lg">
          <ShoppingCart size={20} strokeWidth={1.5} />
        </div>
        <h1 className="text-2xl font-semibold text-gray-800">Productos</h1>
        <span className="ml-auto text-sm text-gray-400">{products.length} items</span>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">ID</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Nombre</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wide">Precio</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map(p => (
              <tr
                key={p.id}
                onClick={() => openModal(p)}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="px-4 py-3 text-sm text-gray-400">#{p.id}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-800">{p.name}</td>
                <td className="px-4 py-3 text-right">
                  <span className="text-sm font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                    ${p.price.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={(e) => askDelete(e, p)}
                    className="text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <p className="text-sm font-medium text-gray-700 mb-4">Agregar producto</p>
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="block text-xs text-gray-500 mb-1">Nombre</label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ej: Monitor"
            />
          </div>
          <div className="w-32">
            <label className="block text-xs text-gray-500 mb-1">Precio</label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              type="number"
              value={price}
              onChange={e => setPrice(e.target.value)}
              placeholder="300"
            />
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus size={15} />
            Agregar
          </button>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={closeModal}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-gray-800">Editar producto</h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Nombre</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Precio</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  type="number"
                  value={editPrice}
                  onChange={e => setEditPrice(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={closeModal} className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                Cancelar
              </button>
              <button onClick={handleUpdate} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition-colors">
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {toDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setToDelete(null)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center text-center gap-3 mb-5">
              <div className="bg-red-50 text-red-500 p-3 rounded-full">
                <AlertTriangle size={22} />
              </div>
              <h2 className="text-base font-semibold text-gray-800">¿Eliminar producto?</h2>
              <p className="text-sm text-gray-500">
                Vas a eliminar <span className="font-medium text-gray-700">"{toDelete.name}"</span>. Esta acción no se puede deshacer.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setToDelete(null)}
                className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}