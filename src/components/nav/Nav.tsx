import React from 'react'
import { Link } from "react-router";
import { NAV_LINKS } from '../../utils/data';

function Nav() {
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
      <button type="button" onClick={() => console.log("Button clicked!")} className="bg-red-500 text-white p-2 rounded-md hover:bg-red-600">
        Deconnexion
      </button>
    </div>
  )
}


export default Nav