import { LogOut, ShoppingBag, Film,ShoppingCart } from "lucide-react"
import { useAppStore } from "../../store/useAppStore"
import { Link } from "react-router-dom"

const Navbar = () => {

    const { user, logout, hasRole, cart, clearCart } = useAppStore()

    return (
        <>
            <div className="sticky top-0 w-full h-16 bg-black flex justify-between items-center px-2 z-50">
                <div className="flex items-center gap-4">
                    <div className="flex justify-center items-center gap-2">
                        <Film className="w-6 h-6 text-red-600" />
                        <Link to="/">
                            <h2 className="text-white font-extrabold text-lg">Movie Store</h2>
                        </Link>
                    </div>
                    <div>
                        <Link to="/products" className="bg-red-600 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-xs cursor-pointer">
                            Peliculas
                        </Link>
                    </div>
                    <div>
                        <Link to="/miscompras" className="bg-red-600 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-xs cursor-pointer">
                            Mis Peliculas
                        </Link>
                    </div>

                    {
                        hasRole(["admin", "editor", "manager", "finance", "RRHH"]) &&
                        <div>
                            <Link to="/panel-admin" className="bg-red-600 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-xs cursor-pointer">
                                Panel Admin
                            </Link>
                        </div>
                    }

                </div>

                {
                    user !== null ?
                        <div className="mr-2 flex items-center gap-6">

                            <Link
                                to="/cart"
                                className="relative"
                            >
                                <ShoppingCart
                                    className="text-red-600 hover:text-red-600 cursor-pointer"
                                    size={25}
                                />
                                {
                                    cart.length > 0 &&
                                    <span className="absolute -top-2 -right-2 text-xs text-white rounded-full bg-red-500 w-4 flex justify-center items-center">
                                        {cart.length}
                                    </span>
                                }
                            </Link>

                            <Link
                                to="/profile"
                            >
                                <h2 className="text-lg text-white text-right">{user?.name}</h2>
                                <h3 className="text-xs text-gray-400 text-right">{user?.role}</h3>
                            </Link>

                            <LogOut
                                onClick={() => {
                                    logout()
                                    clearCart()
                                }}
                                className="w-10 h-10 text-red-600 hover:text-red-600 cursor-pointer bg-slate-800 p-2 rounded-md"
                            />
                        </div>
                        :
                        <Link
                            to="/login"
                            className="bg-red-600 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-xs cursor-pointer"
                        >
                            Iniciar Sesión
                        </Link>
                }
            </div>
        </>
    )
}

export default Navbar