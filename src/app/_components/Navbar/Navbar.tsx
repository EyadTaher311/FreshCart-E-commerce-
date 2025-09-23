"use client";
import React, { useEffect, useState } from "react";
import logo from "../../../../public/images/freshcart-logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/CartContext/CartContext";
import axios from "axios";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const { cartCount } = useCart(); // live cart count
  const [userCount, setUserCount] = useState<number>(0); // number of users

  const isActive = (href: string) =>
    pathname === href ? "text-emerald-600 font-semibold" : "hover:text-emerald-600";

  const handleSignOut = () => signOut({ callbackUrl: "/login" });

  // Fetch users count on mount
  useEffect(() => {
    const fetchUserCount = async () => {
      if (!session) return; // only fetch if logged in
      try {
        const res = await axios.get("https://ecommerce.routemisr.com/api/v1/users", {
          headers: {
            Authorization: `Bearer ${session.user?.token || ""}`, // use token from session.user if available
          },
        });
        setUserCount(res.data.length || 0);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      }
    };
    fetchUserCount();
  }, [session]);

  return (
    <nav className="bg-gray-100 text-gray-700 sticky top-0 z-50 shadow-md">
      <div className="container w-full lg:w-[80%] mx-auto p-4 flex flex-col lg:flex-row gap-4 justify-between items-center">
        <div className="left flex items-center gap-6">
          <Link href="/">
            <Image src={logo} alt="logo" className="w-32" />
          </Link>

          <ul className="flex gap-4 lg:gap-6 items-center">
            <li className={isActive("/")}>
              <Link href="/">Home</Link>
            </li>

            {session && (
              <li className={isActive("/cart")}>
                <Link href="/cart" className="relative">
                  Cart
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-4 inline-block bg-red-500 text-white rounded-full px-2 text-sm">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>
            )}

            <li className={isActive("/categories")}>
              <Link href="/categories">Categories</Link>
            </li>
            <li className={isActive("/products")}>
              <Link href="/products">Products</Link>
            </li>
            <li className={isActive("/brands")}>
              <Link href="/brands">Brands</Link>
            </li>
          </ul>
        </div>

        <div className="right flex items-center gap-4">
          {session && userCount > 0 && (
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
              Users: {userCount}
            </span>
          )}
          {!session ? (
            <>
              <Link href="/register" className="hover:text-emerald-600 transition-colors">
                Register
              </Link>
              <Link href="/login" className="hover:text-emerald-600 transition-colors">
                Login
              </Link>
            </>
          ) : (
            <span
              className="hover:text-emerald-600 cursor-pointer transition-colors"
              onClick={handleSignOut}
            >
              Sign out
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}
