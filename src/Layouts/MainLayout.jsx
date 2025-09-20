
import Navbar from '../Components/Navbar.jsx'
import { Outlet } from 'react-router-dom'

export default function MainLayout() {
  return <>

    <Navbar />

    <div className="bg-gray-100 min-h-screen pt-2">
      <Outlet />

    </div>
  </>
}
