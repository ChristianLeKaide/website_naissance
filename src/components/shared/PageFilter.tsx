import React from 'react'
import { Link } from 'react-router';

type Props = {
  btnText: string;
  btnLink: string;
  placeholder: string;
  filterRef: React.RefObject<HTMLInputElement | null>;
  onFilter: () => void;
};


function PageFilter({btnText, btnLink, placeholder, filterRef, onFilter}: Props) {
  return (
    <div className=" bg-white shadow-md rounded-md mb-3 p-2 flex justify-between items-center">
        <input
          type="text"
          name="search"
          id="search"
          placeholder={placeholder}
          className="p-1 border border-gray-300 rounded-md w-80"
          ref={filterRef}
          onKeyUp={onFilter}
        />

        <Link to={btnLink} className="bg-green-500 text-white px-4 py-1 rounded-md hover:bg-green-600 transition-colors duration-300">
          {btnText}
        </Link>
      </div>
  )
}

export default PageFilter