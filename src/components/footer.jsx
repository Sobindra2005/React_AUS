export function Footer(){
    return (
        <footer className="bg-gray-900 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <span className="text-2xl font-black tracking-tighter mb-4 block">VOGUE.</span>
                    <p className="text-vogue-text-subtle text-sm mb-6">Your premier destination for the latest fashion trends and timeless classics.</p>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Shop</h4>
                    <ul className="space-y-2 text-vogue-text-subtle text-sm">
                        <li><a href="#" className="hover:text-vogue-canvas transition-colors">Women</a></li>
                        <li><a href="#" className="hover:text-vogue-canvas transition-colors">Men</a></li>
                        <li><a href="#" className="hover:text-vogue-canvas transition-colors">Accessories</a></li>
                        <li><a href="#" className="hover:text-vogue-canvas transition-colors">Shoes</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Company</h4>
                    <ul className="space-y-2 text-vogue-text-subtle text-sm">
                        <li><a href="#" className="hover:text-vogue-canvas transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-vogue-canvas transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-vogue-canvas transition-colors">Store Locator</a></li>
                        <li><a href="#" className="hover:text-vogue-canvas transition-colors">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Newsletter</h4>
                    <p className="text-vogue-text-subtle text-sm mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                    <div className="flex">
                        <input type="email" placeholder="Your email" className="bg-vogue-dark-muted border-none px-4 py-2 text-sm w-full focus:ring-1 focus:ring-vogue-canvas rounded-l-vogue-control outline-none" />
                        <button className="bg-vogue-canvas text-vogue-action px-4 py-2 text-sm font-bold rounded-r-vogue-control">Subscribe</button>
                    </div>
                </div>
            </div>
        </footer>
    )
}