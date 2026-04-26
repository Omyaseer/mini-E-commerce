
import { NavLink } from "react-router-dom";
export default function NotFound() {
    return (
        <div className="flex flex-col justify-center items-center min-h-screen">
            <h1 className="text-6xl font-bold mb-4">404</h1>
            <p className="text-2xl">Page Not Found</p>
            <NavLink to="/" className="mt-6 text-blue-500 hover:underline">BACK TO HOME</NavLink>
        </div>
    )
}