export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-400 py-16 border-t border-white/5 relative z-10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 32 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="text-orange-400"
                        >
                            <path
                                d="M17.3333 2.66669L4 17.3334H16L14.6667 29.3334L28 14.6667H16L17.3333 2.66669Z"
                                fill="url(#footer_paint)"
                            />
                            <defs>
                                <linearGradient
                                    id="footer_paint"
                                    x1="16"
                                    y1="2.66669"
                                    x2="16"
                                    y2="29.3334"
                                    gradientUnits="userSpaceOnUse"
                                >
                                    <stop stopColor="#F97316" />
                                    <stop offset="1" stopColor="#EC4899" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span className="text-xl font-bold text-white">Nano Banana</span>
                    </div>
                    <p className="text-sm">
                        Premium, cold-pressed juices redefining the future of freshness.
                        Pure ingredients, no compromise.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-6">Shop</h3>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                All Flavors
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Cream Mango
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Dutch Chocolate
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Ruby Pomegranate
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-6">Support</h3>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                FAQ
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Shipping & Returns
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-orange-400 transition-colors">
                                Contact Us
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-6">Stay Fresh</h3>
                    <p className="text-sm mb-4">
                        Subscribe to our newsletter for exclusive drops and fresh updates.
                    </p>
                    <form className="flex">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-gray-900 border border-gray-800 text-white px-4 py-2 w-full rounded-l-md focus:outline-none focus:border-orange-500 transition-colors"
                        />
                        <button
                            type="submit"
                            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-r-md transition-colors font-medium"
                        >
                            Join
                        </button>
                    </form>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-900 text-sm flex flex-col md:flex-row justify-between items-center text-gray-500">
                <p>© 2026 Nano Banana. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">
                        Privacy Policy
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        Terms of Service
                    </a>
                </div>
            </div>
        </footer>
    );
}
