import axios from "axios"
import { Activity, Search } from "lucide-react"
import { useEffect, useState } from "react"
import { useAppStore } from "../../store/useAppStore"
import Product from "../../components/Products/Product"
import PopupDetailsProduct from "../../components/Products/PopupDetailsProduct"

const API = "https://a6751159a81414c8.mokky.dev"

const Products = () => {

    const { addToCart } = useAppStore()

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [show, setShow] = useState(false)
    const [product, setProduct] = useState(null)

    const [category, setCategory] = useState("Todas")
    const [search, setSearch] = useState("")

    useEffect(() => {

        const fetchProducts = async () => {

            setLoading(true)

            try {

                const response = await axios.get(`${API}/products`)

                setProducts(response.data)

            } catch (err) {

                console.log(err)

            } finally {

                setLoading(false)

            }

        }

        fetchProducts()

    }, [])

    const handlePopup = (active) => {
        setShow(active)
    }

    const hadnleProduct = (productOnly) => {
        setProduct(productOnly)
    }

    /* ================================
       CATEGORIAS
    =================================*/

    const categories = [
        "Todas",
        ...new Set(products.map(p => p.category?.name).filter(Boolean))
    ]

    /* ================================
       FILTRO CATEGORIA + BUSCADOR
    =================================*/

    const filteredProducts = products.filter((p) => {

        const matchCategory =
            category === "Todas" || p.category?.name === category

        const matchSearch =
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.description.toLowerCase().includes(search.toLowerCase()) ||
            p.category?.name.toLowerCase().includes(search.toLowerCase())

        return matchCategory && matchSearch

    })

    /* ================================
       CONTADOR
    =================================*/

    const countMovies = (cat) => {

        if (cat === "Todas") return products.length

        return products.filter(p => p.category?.name === cat).length

    }

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-screen">
                <Activity className="h-20 w-20 text-red-600 animate-spin" />
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-start min-h-screen p-6 relative z-10">

            <h1 className="text-3xl font-bold text-slate-900 mb-6">
                Catálogo de Peliculas
            </h1>

            {/* ================================
               BUSCADOR
            =================================*/}

            <div className="relative w-full max-w-md mb-8">

                <Search className="absolute left-3 top-3 text-gray-400" size={18} />

                <input
                    type="text"
                    placeholder="Buscar pelicula..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                />

            </div>

            {/* ================================
                CATEGORIAS ESTILO NETFLIX
            =================================*/}

            <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide w-full max-w-6xl">

                {categories.map((cat, index) => (

                    <button
                        key={index}
                        onClick={() => setCategory(cat)}
                        className={`flex items-center gap-2 px-5 py-2 rounded-full font-semibold whitespace-nowrap transition
                        
                        ${category === cat
                                ? "bg-red-600 text-white shadow-lg scale-105"
                                : "bg-gray-200 hover:bg-gray-300"
                            }`}
                    >

                        {cat}

                        <span className={`text-xs px-2 py-1 rounded-full
                        
                        ${category === cat
                                ? "bg-white text-red-600"
                                : "bg-gray-400 text-white"
                            }`}>

                            {countMovies(cat)}

                        </span>

                    </button>

                ))}

            </div>

            {/* ================================
                GRID DE PELICULAS
            =================================*/}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl">

                {filteredProducts.map((item, index) => (

                    <Product
                        key={index}
                        item={item}
                        handlePopup={handlePopup}
                        hadnleProduct={hadnleProduct}
                        addToCart={addToCart}
                    />

                ))}

            </div>

            {show &&
                <PopupDetailsProduct
                    {...{
                        product,
                        handlePopup,
                        hadnleProduct,
                        addToCart
                    }}
                />
            }

        </div>
    )
}

export default Products