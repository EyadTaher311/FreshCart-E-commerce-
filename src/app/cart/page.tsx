"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/app/CartContext/CartContext";
import Link from "next/link";

interface Order {
  id: string;
  totalPrice: number;
  status: string;
  createdAt: string;
}

export default function Cart() {
  // ---------------- HOOKS ----------------
  const { data: session } = useSession();
  const { products, setProducts } = useCart();
  const [actionLoading, setActionLoading] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  const totalPrice = products.reduce((sum, p) => sum + p.price * p.count, 0);

  // ---------------- FETCH ORDERS ----------------
  const fetchOrders = async () => {
    if (!session?.user?.id || !session?.token) return;
    try {
      const res = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${session.user.id}`,
        { headers: { token: session.token } }
      );
      setOrders(res.data.data || []);
    } catch {
      toast.error("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [session?.token]);

  // ---------------- CART ACTIONS ----------------
  const deleteProduct = async (id: string) => {
    if (!session?.token) return;
    setActionLoading(true);
    try {
      await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
        headers: { token: session.token },
      });
      setProducts(prev => prev.filter(p => p.product.id !== id));
      toast.success("Removed from cart");
    } catch {
      toast.error("Failed to remove");
    } finally {
      setActionLoading(false);
    }
  };

  const updateQuantity = async (id: string, count: number) => {
    if (!session?.token || count < 1) return;
    setActionLoading(true);
    try {
      await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${id}`,
        { count },
        { headers: { token: session.token } }
      );
      setProducts(prev => prev.map(p => (p.product.id === id ? { ...p, count } : p)));
      toast.success("Quantity updated");
    } catch {
      toast.error("Failed to update");
    } finally {
      setActionLoading(false);
    }
  };

  const clearCart = async () => {
    if (!session?.token) return;
    setActionLoading(true);
    try {
      await axios.delete("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token: session.token },
      });
      setProducts([]);
      toast.success("Cart cleared");
    } catch {
      toast.error("Failed to clear cart");
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckout = async () => {
    if (!session?.token || !session?.user?.id) return;
    setActionLoading(true);
    try {
      const response = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${session.user.id}?url=http://localhost:3000`,
        { headers: { token: session.token } }
      );
      if (response.data?.url) window.location.href = response.data.url;
      else toast.error("Failed to initiate checkout");
    } catch {
      toast.error("Error initiating checkout");
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- CONDITIONAL RENDER ----------------
  if (!session?.token) {
    return <p className="text-center mt-10">Please login to view your cart</p>;
  }

  if (products.length === 0) {
    return <p className="text-center mt-10 font-bold text-emerald-600">No Products In Cart.</p>;
  }

  // ---------------- JSX ----------------
  return (
    <div className="w-3/4 mx-auto my-12 space-y-6">
      {/* Total & Checkout */}
      <div className="flex justify-between items-center bg-white p-6 rounded shadow-md">
        <div className="text-xl font-bold">Total: {totalPrice.toLocaleString()} EGP</div>
        <Button
          onClick={handleCheckout}
          className="cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white"
          disabled={actionLoading}
        >
          Checkout
        </Button>
      </div>

      {/* Cart Table */}
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg bg-white">
        <div className="flex justify-end p-4">
          <Button
            onClick={clearCart}
            disabled={actionLoading}
            className="bg-red-500 cursor-pointer hover:bg-red-600 text-white"
          >
            Clear Cart
          </Button>
        </div>

        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2">Image</th>
              <th className="px-4 py-2">Product</th>
              <th className="px-4 py-2">Qty</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.product.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">
                  <img src={p.product.imageCover} alt={p.product.title} className="w-16 h-16 object-contain" />
                </td>
                <td className="px-4 py-2 font-semibold">{p.product.title}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(p.product.id, p.count - 1)}
                      disabled={actionLoading || p.count <= 1}
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    >
                      -
                    </button>
                    <span>{p.count}</span>
                    <button
                      onClick={() => updateQuantity(p.product.id, p.count + 1)}
                      disabled={actionLoading}
                      className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="px-4 py-2 font-semibold">{(p.price * p.count).toLocaleString()} EGP</td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => deleteProduct(p.product.id)}
                    disabled={actionLoading}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Orders */}
      <div className="mt-10 bg-white p-6 rounded shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-emerald-600">Your Orders</h2>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <ul className="space-y-3">
            {orders.map(order => (
              <li key={order.id} className="border p-4 rounded flex justify-between items-center">
                <div>
                  <p>Order ID: {order.id}</p>
                  <p>Total: {order.totalPrice.toLocaleString()} EGP</p>
                  <p>Status: {order.status}</p>
                  <p>Created: {new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <Link href={`/orders/${order.id}`}>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">View</Button>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
