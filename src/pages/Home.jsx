import { Link } from "react-router-dom"
import { Film, ShoppingCart } from 'lucide-react'

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <div className="text-center">
                <h1 className="text-5xl md:text-6xl font-extrabold text-black-900 mb-6 leading-tight">
                    La nueva era de <br /><span className="text-red-600">Peliculas online</span>
                </h1>
               <p className="text-lg text-blue-600 mb-8 max-w-2xl mx-auto">
                    Es una plataforma web demostrativa de streaming enfocada en el modelo de negocio B2B (Business to Business), donde pueden arrendar contenido audiovisual, eventos o plataformas internas.
                </p>
                <Link
                    to="/login"
                    className="bg-red-600 hover:bg-red-600 text-white font-bold py-4 px-8 rounded-full transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3 text-lg"
                >
                    Rentar Pelicula<Film />
                </Link>
            </div>
        </div>
    )
}

export default Home