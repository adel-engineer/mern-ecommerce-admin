const Order = require("../models/Order");
const Cart = require("../models/Cart");
const User = require("../models/User");
const Product = require("../models/Product");
const { Parser } = require("json2csv");

// =======================================
// USER CHECKOUT
// =======================================

exports.checkout = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      address,
      city,
      paymentMethod,
      cardNumber
    } = req.body;

    const cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const orderItems = cart.items.map(item => ({
      product: item.product._id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));

    const totalAmount = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      shippingInfo: {
        fullName,
        phone,
        address,
        city
      },
      paymentInfo: {
        method: paymentMethod,
        cardLast4:
          paymentMethod === "card"
            ? cardNumber.slice(-4)
            : ""
      }
    });

    cart.items = [];
    await cart.save();

    res.status(201).json(order);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Checkout failed" });
  }
};

// =======================================
// USER GET OWN ORDERS
// =======================================

exports.getUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 });

  res.json(orders);
};

// =======================================
// ADMIN GET ALL ORDERS
// =======================================

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// =======================================
// ADMIN UPDATE ORDER STATUS
// =======================================

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.json({ message: "Status updated", order });

  } catch (error) {
    res.status(500).json({ message: "Failed to update status" });
  }
};

// =======================================
// ADMIN DELETE ORDER
// =======================================

exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};

// =======================================
// ADMIN DASHBOARD STATS
// =======================================

exports.getDashboardStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();

    const revenueData = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$totalAmount" } } }
    ]);

    const totalRevenue = revenueData[0]?.total || 0;

    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();

    res.json({
      totalOrders,
      totalRevenue,
      totalUsers,
      totalProducts
    });

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};

// =======================================
// ADMIN EXPORT CSV
// =======================================

exports.exportOrdersCSV = async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email");

  const fields = [
    "_id",
    "totalAmount",
    "status",
    "createdAt"
  ];

  const parser = new Parser({ fields });
  const csv = parser.parse(orders);

  res.header("Content-Type", "text/csv");
  res.attachment("orders.csv");
  return res.send(csv);
};