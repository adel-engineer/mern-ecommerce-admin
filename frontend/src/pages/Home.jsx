import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-10 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Welcome to MyStore
        </h1>
        <p className="text-xl mb-8">
          Your one-stop shop for high-quality tech products.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Shop Now
        </button>
      </section>

      {/* Features Section */}
      <section className="py-20 px-10">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-4">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              We deliver your products quickly and safely.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-4">
              Secure Payment
            </h3>
            <p className="text-gray-600">
              Your transactions are encrypted and secure.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-4">
              Quality Products
            </h3>
            <p className="text-gray-600">
              We provide only premium quality items.
            </p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-gray-900 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Start Shopping?
        </h2>
        <button
          onClick={() => navigate("/products")}
          className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Explore Products
        </button>
      </section>

    </div>
  );
}

export default Home;