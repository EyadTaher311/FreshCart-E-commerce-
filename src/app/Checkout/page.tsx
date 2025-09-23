"use client";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import { toast } from "sonner";
import AxiosError from "axios"

export default function CheckoutPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.token) {
      toast.error("You must be logged in to checkout");
      setLoading(false);
      return;
    }

    const createCheckout = async () => {
      try {
        // Call your backend to create checkout session
        const res = await axios.get(
          `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${session.user.id}?url=${window.location.origin}`,
          { headers: { token: session.token } }
        );

        if (res.data?.url) {
          
          window.location.href = res.data.url;
        } else {
          toast.error("Failed to create checkout session");
          setLoading(false);
        }
      } catch (err: unknown) {
        if(err instanceof AxiosError)
        console.error(err);
        toast.error("Error initiating checkout");
        setLoading(false);
      }
    };

    createCheckout();
  }, [session]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      {loading ? (
        <p className="text-emerald-600 text-xl font-bold">
          Redirecting to checkout...
        </p>
      ) : (
        <p className="text-red-600 text-xl font-bold">
          Unable to proceed to checkout.
        </p>
      )}
    </div>
  );
}
