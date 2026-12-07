

import { ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router";



export function ProductCard({product}) {
    return (
        <Link
            to={`/vouge/product/${product.slug}`}
            className="group bg-white p-3 rounded-xl shadow-sm border border-borderColor flex flex-col w-full cursor-pointer hover:shadow-md transition-shadow duration-300"
        >
            {/* Image Container */}
            <div className="relative bg-tags rounded-xl overflow-hidden aspect-[4/5] mb-4">

                {/* Discount Badge */}
                {product.discountBadge && (
                    <div className="absolute top-3 left-3 bg-black px-3 py-1 rounded-full z-10">
                        <span className="text-white font-bold text-xs tracking-wide">
                            {product.discountBadge}
                        </span>
                    </div>
                )}

                {/* Floating Actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 md:opacity-100">

                    <button
                        type="button"
                        onClick={(e) => e.preventDefault()}
                        className="bg-white p-2 rounded-full shadow-sm text-body-color hover:text-black transition-colors flex items-center justify-center"
                    >
                        <ShoppingBag size={16} strokeWidth={2} />
                    </button>
                </div>

                {/* Product Image */}
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Product Info */}
            <div className="flex flex-col px-1 pb-1">

                {/* Category & Rating */}
                <div className="flex justify-between items-center mb-1.5">
                    <span className="font-medium text-body-color text-[13px]">
                        {product.category}
                    </span>

                    <div className="flex items-center gap-1 font-bold text-black text-sm">
                        <Star
                            size={14}
                            className="fill-yellow-400 text-yellow-400"
                        />
                        {product.rating.toFixed(1)}
                    </div>
                </div>

                {/* Product Name */}
                <h3 className="font-bold text-black text-body leading-tight mb-2.5">
                    {product.name}
                </h3>

                {/* Pricing */}
                <div className="flex items-baseline gap-2">
                    <span className="font-extrabold text-black text-body">
                        ${product.price.toFixed(2)}
                    </span>

                    {product.originalPrice && (
                        <span className="font-medium text-body-color line-through text-[14px]">
                            ${product.originalPrice.toFixed(2)}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}
