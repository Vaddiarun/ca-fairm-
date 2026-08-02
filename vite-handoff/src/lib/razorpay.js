import { wa, BRAND } from "../config.js";

const API_BASE_URL = "https://payment-razor.onrender.com";

export function parsePriceToRupees(price) {
  return Number(String(price).replace(/[^0-9]/g, "")) || 0;
}

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

async function createOrder({ name, email, phone, amount }) {
  const res = await fetch(`${API_BASE_URL}/api/payment/create-order`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, amount }),
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Couldn't start payment. Please try again.");
  }
  return data;
}

async function verifyPayment(razorpayResponse) {
  const res = await fetch(`${API_BASE_URL}/api/payment/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      razorpay_order_id: razorpayResponse.razorpay_order_id,
      razorpay_payment_id: razorpayResponse.razorpay_payment_id,
      razorpay_signature: razorpayResponse.razorpay_signature,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || "We couldn't verify your payment.");
  }
  return data;
}

// amount is the plain rupee value (e.g. 2299 for ₹2,299) — the backend converts to paise.
export async function startPayment({ name, email, phone, service, amount }, { onSuccess, onError }) {
  const ready = await loadRazorpayScript();
  if (!ready) {
    onError?.("Couldn't load the payment gateway. Check your connection and try again.");
    return;
  }

  let orderData;
  try {
    orderData = await createOrder({ name, email, phone, amount });
  } catch (err) {
    onError?.(err.message);
    return;
  }

  const { order, key_id } = orderData;

  const rzp = new window.Razorpay({
    key: key_id,
    amount: order.amount,
    currency: order.currency,
    order_id: order.id,
    name: BRAND,
    description: service,
    prefill: { name, email, contact: phone },
    theme: { color: "#14b8a6" },
    handler: async (response) => {
      // Open the WhatsApp tab synchronously, right as the click-driven handler fires —
      // if we wait until after the `await` below, browsers no longer treat it as
      // user-initiated and silently block the popup. We navigate this blank tab
      // to the real wa.me URL once we know verification succeeded.
      const waWindow = window.open("", "_blank");
      try {
        const verifyData = await verifyPayment(response);
        onSuccess?.({ ...response, paymentRecord: verifyData.paymentRecord, waWindow });
      } catch (err) {
        waWindow?.close();
        onError?.(
          `${err.message} Your payment ID is ${response.razorpay_payment_id} — please share this with our team.`
        );
      }
    },
    modal: {
      ondismiss() {
        onError?.("Payment was cancelled.");
      },
    },
  });
  rzp.on("payment.failed", (response) => {
    onError?.(response.error?.description || "Payment failed. Please try again.");
  });
  rzp.open();
}

export function buildOrderWhatsAppUrl({ name, email, phone, service, price, paymentId }) {
  const lines = [
    `Hi ${BRAND}, I've completed payment for *${service}* (${price}).`,
    `Name: ${name}`,
    `Phone: ${phone}`,
  ];
  if (email) lines.push(`Email: ${email}`);
  if (paymentId) lines.push(`Payment ID: ${paymentId}`);
  return wa(lines.join("\n"));
}

// Sends the confirmed order details to WhatsApp. If a pre-opened window (see
// startPayment's handler) is passed in, it's navigated in place — that tab was
// opened synchronously on the click so it survives popup blockers. Otherwise
// falls back to opening a fresh tab, which may be blocked outside a click.
export function sendOrderToWhatsApp(details, targetWindow) {
  const url = buildOrderWhatsAppUrl(details);
  if (targetWindow && !targetWindow.closed) {
    targetWindow.location.href = url;
  } else {
    window.open(url, "_blank");
  }
  return url;
}
