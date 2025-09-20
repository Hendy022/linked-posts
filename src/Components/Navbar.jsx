import { Navbar as HeroNavbar, NavbarBrand, NavbarContent, NavbarItem} from "@heroui/react";
import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext.jsx";


export default function Navbar() {

  const { isLoggedIn, setIsLoggedIn , setUserData , userData } = useContext(AuthContext)
  const navigate = useNavigate();

  function logOut() {
    localStorage.removeItem('token');
    setUserData(null)
    setIsLoggedIn(null);
    navigate('/login');
  }


  return (
    <HeroNavbar className="capitalize ">
      <NavbarBrand>
        <NavLink to={'/'} className="font-bold text-inherit">Linked Posts </NavLink>
      </NavbarBrand>

      <NavbarContent justify="end">
        {isLoggedIn ? <>

          <NavbarItem >
            <NavLink className={'flex'} to={'/profile'}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
              {userData?.name}
            </NavLink>
          </NavbarItem>
          <NavbarItem className="cursor-pointer" onClick={logOut}>
            LogOut
          </NavbarItem>
        </> :
          <>
            <NavbarItem>
              <NavLink to={'/register'}> Sign Up</NavLink>
            </NavbarItem>

            <NavbarItem>
              <NavLink to={'/login'}> Sign In</NavLink>
            </NavbarItem>
          </>


        }

      </NavbarContent>
    </HeroNavbar>
  )
}
