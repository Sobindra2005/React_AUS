import { useEffect, useState } from "react";
import { getProductDetails } from "../api/axios";
import { Header } from "../components/header";
import { ProductInfo } from "../components/product/productInfo";
import { useParams } from "react-router";


export function ProductDetails() {
    const [product, setProduct] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const params = useParams()

    useEffect(() => {
        async function fetchProductDetails() {
            const response = await getProductDetails(params.slug);
            setProduct(response)
            setIsLoading(false)
        }

        fetchProductDetails()
    }, [])

    return (
        <>
            <main className=" max-w-area mx-auto">
                {isLoading ? <h1>loading </h1> : <ProductInfo product={product} />}
            </main>
        </>
    )
}