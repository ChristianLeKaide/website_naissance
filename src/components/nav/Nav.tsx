import { Link, useNavigate } from "react-router";
import { NAV_LINKS } from '../../utils';
import { useAuthContext } from "../../context/AuthContextProvider";

function Nav() {
  const { logout } = useAuthContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="z-10 bg-white shadow-xl w-56 min-h-screen fixed flex flex-col justify-between">
      <Link to="/private/declarations"
      className="bg-blue-700 py-5 uppercase text-center  font-bold text-white">
      Les nouvelles vies</Link>
      <ul>
        {NAV_LINKS.map((link, index) => (
          <li key={index}>
            <Link to={link.to} className="block py-2 px-4 hover:bg-gray-200">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" onClick={handleLogout} className="bg-red-500 text-white p-2 mb-3 rounded-md hover:bg-red-600">
        Deconnexion
      </button>
    </div>
  )
}


export default Nav