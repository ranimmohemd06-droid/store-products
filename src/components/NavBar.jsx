import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <nav className="flex gap-4 p-4 bg-pink-200">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  )
}

export default Navbar