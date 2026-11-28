import { Link } from 'react-router'

const NotFound = () => {
  return (
    <div className="p-4">
      <h1>404 - Page Not Found</h1>

      <Link to="/">
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound