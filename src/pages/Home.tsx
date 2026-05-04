import { useNavigate } from "react-router"

export function Home(){
    const navigate = useNavigate()

    function procudtsOpen(){
        navigate("/products")
    }

    return(
        <div>
            <h1>Página Home</h1>

            <nav>
                <a href="/products">Produtos</a>
                <a href="/products?category=tvs">Categoria</a>

                <button type="button" onClick={procudtsOpen}>Ver produtos</button>
            </nav>
        </div>
    )
}