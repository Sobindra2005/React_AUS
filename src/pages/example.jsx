
export function ExampleComponent({ children }) {

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow">

                <h1 className="mb-2 text-2xl font-bold text-gray-800">
                    Welcome Back!
                </h1>

                <p className="mb-6 text-gray-500">
                    Here's your dashboard overview.
                </p>

               {children}

                <div className="mt-8">
                    <h2 className="mb-4 text-xl font-semibold">Recent Activities</h2>

                    <div className="space-y-3">
                        <div className="rounded-lg border p-4">
                            John purchased a new product.
                        </div>

                        <div className="rounded-lg border p-4">
                            Sarah created an account.
                        </div>

                        <div className="rounded-lg border p-4">
                            Alex completed an order.
                        </div>
                    </div>
                </div>

                <button className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
                    View More
                </button>

            </div>
        </div>
    );
}
