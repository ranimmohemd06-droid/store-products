
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'

const API = 'https://fakestoreapi.com/products'

const Products = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category') || 'all'

  useEffect(() => {
    
async function fetchProducts() {
  try {
    setLoading(true)
    setError(null)

    const res = await fetch(API)

    console.log('Response status:', res.status)

    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.status}`)
    }

    const data = await res.json()

    console.log('Products received:', data)

    setProducts(data)
  } catch (err) {
    console.error('Fetch Error:', err)
    setError(err.message)
  } finally {
    setLoading(false)
  }
}


    async function fetchCategories() {
      try {
        const res = await fetch(`${API}/categories`)
        const data = await res.json()
        setCategories(data)
      } catch (err) {
        console.log(err)
      }
    }

    fetchProducts()
    fetchCategories()
  }, [])

  const filteredProducts =
    category === 'all'
      ? products
      : products.filter(p => p.category === category)

  return (
    <section className="p-6 bg-gray-50 min-h-screen">

      <h1 className="mb-6 text-3xl font-bold text-pink-600">
        Products
      </h1>

      <select
        value={category}
        onChange={e => setSearchParams(
          e.target.value === 'all'
            ? {}
            : { category: e.target.value }
        )}
        className="mb-6 border border-pink-300 rounded-lg p-2 bg-white"
      >
        <option value="all">All categories</option>

        {categories.map(c => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {loading && <p className="text-pink-500">Loading...</p>}

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

        {filteredProducts.map(p => (
          <div
            key={p.id}
            className="border rounded-xl p-4 bg-white shadow-sm hover:shadow-lg transition"
          >
            <img
              src={p.image}
              alt={p.title}
              className="h-48 w-full object-contain p-2"
            />

            <h2 className="mt-3 font-bold text-gray-800">
              {p.title}
            </h2>

            <p className="text-pink-600 font-bold mt-2">
              ${p.price}
            </p>

            <Link
              to={`/products/${p.id}`}
              className="inline-block mt-3 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition"
            >
              View details
            </Link>
          </div>
        ))}

      </div>
    </section>
  )
}

export default Products
