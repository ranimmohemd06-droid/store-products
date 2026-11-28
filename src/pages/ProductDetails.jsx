import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

const API = 'https://fakestoreapi.com/products'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true)
        setError(null)

        const res = await fetch(`${API}/${id}`)

        if (!res.ok) throw new Error('Product not found')

        const data = await res.json()
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  return (
    <section className="flex flex-col gap-4 p-4">
      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {product && (
        <div className="flex flex-col gap-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-60 object-contain"
          />

          <h1 className="text-2xl font-bold">
            {product.title}
          </h1>

          <p>{product.description}</p>

          <p>Price: ${product.price}</p>

          <p>Category: {product.category}</p>
        </div>
      )}

      <button onClick={() => navigate(-1)}>
        Back
      </button>
    </section>
  )
}

export default ProductDetails