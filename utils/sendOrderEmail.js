const nodemailer = require("nodemailer");

const sendOrderEmail = async (order) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const itemsHtml = order.items.map(item => `
    <tr>
      <td>${item.name}</td>
      <td>${item.quantity}</td>
      <td>$${item.price}</td>
      <td>$${item.price * item.quantity}</td>
    </tr>
  `).join("");

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.ADMIN_EMAIL,
    subject: `🛒 New Order Received - $${order.totalAmount}`,
    html: `
      <h2>New Order Received</h2>

      <h3>Customer Information:</h3>
      <p><strong>Name:</strong> ${order.shippingInfo.fullName}</p>
      <p><strong>Phone:</strong> ${order.shippingInfo.phone}</p>
      <p><strong>Address:</strong> ${order.shippingInfo.address}</p>
      <p><strong>City:</strong> ${order.shippingInfo.city}</p>

      <h3>Order Items:</h3>
      <table border="1" cellpadding="8" cellspacing="0">
        <tr>
          <th>Product</th>
          <th>Qty</th>
          <th>Price</th>
          <th>Total</th>
        </tr>
        ${itemsHtml}
      </table>

      <h2>Total Amount: $${order.totalAmount}</h2>

      <p>Payment Method: ${order.paymentInfo.method}</p>
    `
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendOrderEmail;