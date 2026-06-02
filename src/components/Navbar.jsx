import { useAuth } from '../context/AuthContext';
const Navbar = () => {
  const { user } = useAuth();
  return (
    <nav className="navbar navbar-dark bg-primary px-3">
      <span className="navbar-brand">PMS Frontend</span>
      <span className="text-white">{user?.name} - {user?.role}</span>
    </nav>
  );
};
export default Navbar;