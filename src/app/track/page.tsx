"use client";

import { useState } from "react";

interface Order {
  id: string;
  customerName: string;
  phone: string;
  product: string;
  status: string;
  date: string;
}

const statuses = [
  { id: "received", label: "Order Received", icon: "📋" },
  { id: "design_approved", label: "Design Approved", icon: "✅" },
  { id: "engraving", label: "Engraving", icon: "⚡" },
  { id: "packaging", label: "Packaging", icon: "📦" },
  { id: "shipped", label: "Shipped", icon: "🚚" },
  { id: "delivered", label: "Delivered", icon: "🎉" },
];

export default function TrackOrderPage() {
  const [phone, setPhone] = useState("");
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);

    const storedOrders = localStorage.getItem("wintrix_orders");
    if (storedOrders) {
      const orders: Order[] = JSON.parse(storedOrders);
      const found = orders.find(
        (o) =>
          (phone && o.phone === phone) ||
          (orderId && o.id === orderId)
      );
      if (found) {
        setOrder(found);
        setNotFound(false);
      } else {
        setOrder(null);
        setNotFound(true);
      }
    } else {
      setOrder(null);
      setNotFound(true);
    }
  };

  const getStatusIndex = (status: string) => {
    return statuses.findIndex((s) => s.id === status);
  };

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            Track Your <span className="gold-text-gradient">Order</span>
          </h1>
          <p className="text-[#a0a0a0] max-w-xl mx-auto">
            Enter your phone number or order ID to check your order status
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-4 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Order ID</label>
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none"
                placeholder="WCX-XXXXX"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full px-6 py-3 gold-gradient text-black font-bold rounded-full"
          >
            Track Order
          </button>
        </form>

        {/* Order Found */}
        {order && (
          <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-[#a0a0a0]">Order ID</p>
                <p className="text-white font-bold">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-[#a0a0a0]">Date</p>
                <p className="text-white">{order.date}</p>
              </div>
            </div>

            <div className="mb-6 p-4 bg-[#141414] rounded-xl">
              <p className="text-sm text-[#a0a0a0]">Product</p>
              <p className="text-white font-semibold">{order.product}</p>
              <p className="text-sm text-[#a0a0a0] mt-1">Customer: {order.customerName}</p>
            </div>

            {/* Progress Steps */}
            <div className="space-y-4">
              {statuses.map((status, index) => {
                const currentIndex = getStatusIndex(order.status);
                const isCompleted = index <= currentIndex;
                const isCurrent = index === currentIndex;

                return (
                  <div key={status.id} className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isCompleted
                          ? "bg-[#d4af37]/20 border-2 border-[#d4af37]"
                          : "bg-[#141414] border-2 border-[#2a2a2a]"
                      }`}
                    >
                      <span className={isCompleted ? "" : "opacity-30"}>
                        {status.icon}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p
                        className={`font-semibold text-sm ${
                          isCompleted ? "text-white" : "text-[#555]"
                        } ${isCurrent ? "text-[#d4af37]" : ""}`}
                      >
                        {status.label}
                        {isCurrent && (
                          <span className="ml-2 text-xs bg-[#d4af37]/20 text-[#d4af37] px-2 py-0.5 rounded-full">
                            Current
                          </span>
                        )}
                      </p>
                    </div>
                    {isCompleted && (
                      <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Not Found */}
        {notFound && searched && (
          <div className="text-center p-8 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
            <p className="text-[#a0a0a0] mb-4">
              No order found with that information. Please check your details or contact us.
            </p>
            <a
              href="https://wa.me/919844942547?text=Hi!%20I%20want%20to%20check%20my%20order%20status."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-green-500 text-green-400 rounded-full inline-block hover:bg-green-500/10 transition-colors"
            >
              Ask on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
