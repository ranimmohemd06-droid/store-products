import { Link } from 'react-router'

const Home = () => {
  return (
    <div className="p-8 text-center">
      <h1 className="text-4xl font-bold text-pink-600 mb-6">
        Welcome to Store 
      </h1>

      <p className="text-gray-600 mb-6">
        Discover our amazing products
      </p>

      <Link
        to="/products"
        className="inline-block bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition"
      >
        View Products
      </Link>
    </div>
  )
}

export default Home