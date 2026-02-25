import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    try {
      await API.put("/cart/update", {
        productId,
        quantity
      });

      fetchCart();
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const removeItem = async (productId) => {
    try {
      await API.post("/cart/remove", { productId });
      fetchCart();
    } catch (error) {
      console.error("Remove failed:", error);
    }
  };

  const totalAmount = cart.items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8">Your Cart</h1>

      {cart.items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {cart.items.map((item) => (
            <div
              key={item.product._id}
              className="bg-white p-6 mb-6 rounded-xl shadow-md flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-semibold">
                  {item.product.name}
                </h2>
                <p className="text-gray-600">
                  ${item.product.price}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() =>
                    updateQuantity(item.product._id, item.quantity - 1)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  -
                </button>

                <span className="text-lg font-bold">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    updateQuantity(item.product._id, item.quantity + 1)
                  }
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  +
                </button>

                <button
                  onClick={() =>
                    removeItem(item.product._id)
                  }
                  className="text-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white p-6 rounded-xl shadow-md mt-6">
            <h2 className="text-2xl font-bold">
              Total: ${totalAmount}
            </h2>

            <button
              onClick={() => navigate("/checkout")}
              className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;