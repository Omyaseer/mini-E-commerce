import { NavLink } from "react-router-dom";
import { RiSearchLine } from "react-icons/ri";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import { GoPerson } from "react-icons/go";

export default function Navbar() {
  return (
    <header className="bg-white border-b-2 border-gray-200 ">
      <nav className="container px-3 md:px-0  mx-auto flex justify-between py-6 items-center  ">
        <div>
          <img src="/public/Logo.png" alt="logo" />
        </div>

        <form className="hidden xl:flex max-w-full  xl:w-xl  items-center  focus-within:border-black bg-gray-100 rounded-md overflow-hidden">
          <div className="flex items-center outline-0 gap-3 px-4 grow">
            <RiSearchLine className="text-xl text-black" />
            <input
              type="search"
              placeholder="Search"
              className="grow bg-transparent text-black placeholder:text-gray-400 p-2.5"
            />
          </div>
        </form>

        <ul className=" gap-12  hidden md:flex">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-black font-bold" : "text-gray-300 font-bold"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-black font-bold" : "text-gray-300 font-bold"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "text-black font-bold" : "text-gray-300 font-bold"
              }
            >
              Contact us
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/plog"
              className={({ isActive }) =>
                isActive ? "text-black font-bold" : "text-gray-300 font-bold"
              }
            >
              Plog
            </NavLink>
          </li>
        </ul>
        <ul className="hidden md:flex gap-10">
          <li>
            <IoIosHeartEmpty className="text-2xl text-black cursor-pointer" />
          </li>
          <li>
            <IoCartOutline className="text-2xl text-black cursor-pointer" />
          </li>
          <li>
            <GoPerson className="text-2xl text-black cursor-pointer" />
          </li>
        </ul>
        <div >
          <button className="md:hidden cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="none"
                stroke="#000"
                stroke-linecap="square"
                stroke-width="2"
                d="M3 5h18M3 12h18M3 19h18"
              />
            </svg>
            <ul className=" gap-12  hidden md:flex">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive
                      ? "text-black font-bold"
                      : "text-gray-300 font-bold"
                  }
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    isActive
                      ? "text-black font-bold"
                      : "text-gray-300 font-bold"
                  }
                >
                  About
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    isActive
                      ? "text-black font-bold"
                      : "text-gray-300 font-bold"
                  }
                >
                  Contact us
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/plog"
                  className={({ isActive }) =>
                    isActive
                      ? "text-black font-bold"
                      : "text-gray-300 font-bold"
                  }
                >
                  Plog
                </NavLink>
              </li>
            </ul>
            <ul className="hidden md:flex gap-10">
              <li>
                <IoIosHeartEmpty className="text-2xl text-black" />
              </li>
              <li>
                <IoCartOutline className="text-2xl text-black" />
              </li>
              <li>
                <GoPerson className="text-2xl text-black" />
              </li>
            </ul>
          </button>
        </div>
      </nav>
    </header>
  );
}
