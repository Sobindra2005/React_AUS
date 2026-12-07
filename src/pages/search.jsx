
import {
    ChevronDown,
    ChevronUp,
    LayoutGrid,
    List,
    Search,
    X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ProductCard } from "../components/product/productCard";
import { searchProducts } from "../api/axios";

export function SearchPage() {
    const [isLoading, setIsLoading] = useState(true)

    const [products, setProducts] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeSearch, setActiveSearch] = useState("");
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [sizeCounts, setSizeCounts] = useState({
        XS: 0,
        S: 0,
        M: 0,
        L: 0,
        XL: 0,
    });

    useEffect(() => {
        async function fetchProducts() {
            setIsLoading(true)
            const response = await searchProducts({
                keyword: activeSearch,
                sizes: selectedSizes.join(','),
                minPrice: priceRange[0],
                maxPrice: priceRange[1]
            });

            const Products = response.products.map(product => {
                return {
                    id: product._id,
                    slug:product.slug,
                    name: product.name,
                    category: product.category,
                    imageUrl: product.thumbnail,
                    price: !!product.discountPercentage ? product.basePrice - ((product.discountPercentage * 0.01) * product.basePrice) : product.basePrice,
                    originalPrice: product.basePrice,
                    rating: product.averageRating,
                    discountBadge: `SALE ${product.discountPercentage}%`,
                }
            })
            setProducts(Products)
            setSizeCounts(response.sizeCounts)
            setIsLoading(false)
        }

        fetchProducts();

    }, [activeSearch, selectedSizes, priceRange])

    const toggleSize = (size) => {
        setSelectedSizes((prev) =>
            prev.includes(size)
                ? prev.filter((s) => s !== size)
                : [...prev, size]
        );
        console.log(selectedSizes);
    };

    const handleSearch = async (e) => {
        e.preventDefault()
        console.log('searching...')
        setActiveSearch(searchQuery)
    };


    return (
        <div className="min-h-screen bg-white py-8 px-4 sm:px-6 lg:px-8 font-sans text-black">
            <div className="max-w-area mx-auto">
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* Filters Sidebar */}
                    <aside className="w-full lg:w-[240px] shrink-0 hidden lg:block">
                        <h2 className="text-xl font-extrabold mb-8 tracking-tight">
                            Filters
                        </h2>

                        {/* Size Filter */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-4 cursor-pointer group">
                                <h3 className="font-bold text-[14px] group-hover:text-black">
                                    Size
                                </h3>
                                <ChevronUp
                                    size={16}
                                    className="text-body-color"
                                />
                            </div>

                            <div className="space-y-3">
                                {[
                                    { name: "XS", count: sizeCounts["XS"] || 0 },
                                    { name: "S", count: sizeCounts["S"] || 0 },
                                    { name: "M", count: sizeCounts["M"] || 0 },
                                    { name: "L", count: sizeCounts["L"] || 0 },
                                    { name: "XL", count: sizeCounts["XL"] || 0 },
                                ].map((size) => {
                                    const isChecked = selectedSizes.includes(size.name);

                                    return (
                                        <label
                                            key={size.name}
                                            className="flex items-center justify-between cursor-pointer group"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                toggleSize(size.name);
                                            }}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${isChecked
                                                        ? "bg-black border-black text-white"
                                                        : "border-borderColor group-hover:border-black"
                                                        }`}
                                                >
                                                    {isChecked && (
                                                        <svg
                                                            width="10"
                                                            height="10"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="3"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <polyline points="20 6 9 17 4 12" />
                                                        </svg>
                                                    )}
                                                </div>

                                                <span
                                                    className={`text-[13.5px] ${isChecked
                                                        ? "text-black font-semibold"
                                                        : "text-body-color"
                                                        }`}
                                                >
                                                    {size.name}
                                                </span>
                                            </div>

                                            <span className="text-label text-body-color">
                                                ({size.count})
                                            </span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Price Filter */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-4 cursor-pointer group">
                                <h3 className="font-bold text-[14px] group-hover:text-black">
                                    Price Range
                                </h3>
                                <ChevronUp size={16} className="text-body-color" />
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="relative w-1/2">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-body-color text-caption">
                                        $
                                    </span>

                                    <input
                                        type="number"
                                        min={0}
                                        value={priceRange[0]}
                                        onChange={(e) =>
                                            setPriceRange([
                                                Number(e.target.value),
                                                priceRange[1],
                                            ])
                                        }
                                        className="w-full h-10 bg-tags border border-borderColor rounded-md pl-6 pr-3 text-body-color text-[13.5px] outline-none focus:border-black focus:bg-white transition-colors"
                                        placeholder="Min"
                                    />
                                </div>

                                <div className="w-2 h-px bg-borderColor" />

                                <div className="relative w-1/2">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-body-color text-caption">
                                        $
                                    </span>

                                    <input
                                        type="number"
                                        min={0}
                                        value={priceRange[1]}
                                        onChange={(e) =>
                                            setPriceRange([
                                                priceRange[0],
                                                Number(e.target.value),
                                            ])
                                        }
                                        className="w-full h-10 bg-tags border border-borderColor rounded-md pl-6 pr-3 text-body-color text-[13.5px] outline-none focus:border-black focus:bg-white transition-colors"
                                        placeholder="Max"
                                    />
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">

                        {/* Search */}
                        <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
                            <form
                                onSubmit={handleSearch}
                                className="flex-1 relative flex items-center w-full bg-tags rounded-full px-4 h-14 border border-transparent focus-within:border-borderColor focus-within:bg-white transition-all"
                            >
                                <Search
                                    size={20}
                                    className="text-body-color shrink-0"
                                />

                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search for products..."
                                    className="flex-1 bg-transparent border-none outline-none px-3 h-full text-body-color text-[15px] placeholder:text-body-color"
                                />

                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery("")}
                                        className="text-body-color hover:text-black p-1"
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </form>

                            <button
                                onClick={handleSearch}
                                className="h-14 px-8 bg-black hover:bg-gray-800 text-white rounded-full font-semibold text-[14px] flex items-center gap-2 transition-colors shrink-0"
                            >
                                Search
                                <span className="text-lg leading-none">→</span>
                            </button>
                        </div>

                        {/* Results Toolbar */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                            <span className="text-body-color text-body font-medium">
                                {activeSearch ? (
                                    <>
                                        Showing {products.length} results for "
                                        <span className="font-bold text-black">
                                            {activeSearch}
                                        </span>
                                        "
                                    </>
                                ) : (
                                    <>Showing {products.length} recommended products</>
                                )}
                            </span>

                            <div className="flex items-center gap-4">
                                <button className="flex items-center gap-2 text-caption font-medium text-body-color bg-transparent px-2 py-1 hover:text-black transition-colors">
                                    Sort by: Featured
                                    <ChevronDown size={14} className="text-body-color" />
                                </button>

                                <div className="flex items-center gap-1 border border-borderColor rounded-md p-1">
                                    <button className="p-1.5 bg-tags rounded-md text-black transition-colors">
                                        <LayoutGrid size={16} />
                                    </button>

                                    <button className="p-1.5 text-body-color hover:text-black transition-colors">
                                        <List size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10">
                            {isLoading ? <h1>product is loading</h1> :
                                products.length > 0 ?
                                    products.map((product) => {
                                        return (
                                            <ProductCard key={product.id} product={product} />)
                                    })
                                    :
                                    <h1>product not match</h1>
                            }
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
