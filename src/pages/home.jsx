import FashionHero from "../components/home/hero"
import { useEffect, useState } from "react"
import { fetchHomePage } from "../api/axios"
import HeroSkeleton from "../components/uiStates/skeletonUI/hero"
import { ErrorState } from "../components/uiStates/errorStates/error"

export function HomePage() {
    const [heroSlide, setHeroSlides] = useState(null)
    const [isLoading, setisLoading] = useState(true)
    const [isError, setIsError] = useState(false)

    async function GetHeroSlides() {
        try {
            const data = await fetchHomePage();
            setHeroSlides(data.heroSlides)
        } catch (err) {
            console.log(err)
            setIsError(true)
        } finally {
            setisLoading(false)
        }
    }

    useEffect(() => {
        GetHeroSlides()
    }, [])

    const [currentSlides, setCurrentIndex] = useState(0)

    if (isLoading) {
        return (
            < HeroSkeleton />
        )
    }
    else if (isError) {
        return (
            <ErrorState />
        )
    }
    return (
        <>
            {/* hero section */}
            <FashionHero currentSlides={currentSlides} setCurrentIndex={setCurrentIndex} slide={heroSlide[currentSlides]} currentIndex={currentSlides + 1} maxIndex={heroSlide.length} />
        </>
    )
}