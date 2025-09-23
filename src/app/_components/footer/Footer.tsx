"use client"
import Image from "next/image"
import { useState } from "react"

const Footer = () => {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Link sent to: ${email}`)
    setEmail("")
  }

  return (
    <footer className="bg-gray-100 pt-10 mt-10 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Get the FreshCart App
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            We’ll send you a link to download the app on your phone.
          </p>
        </div>

        
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10"
        >
          <label htmlFor="email" className="sr-only">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full sm:w-96 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            type="submit"
            className="bg-green-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Share App Link
          </button>
        </form>

        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t pt-6">
          
          <div className="flex flex-wrap items-center gap-4 justify-center">
            <span className="text-gray-700 text-sm font-medium">
              Payment Partners
            </span>
            <Image
              src="/images/amazon-pay.png"
              alt="Amazon Pay"
              width={80}
              height={30}
              className="hover:scale-105 transition"
            />
            <Image
              src="/images/amex.png"
              alt="Amex"
              width={50}
              height={30}
              className="hover:scale-105 transition"
            />
            <Image
              src="/images/mastercard.png"
              alt="Mastercard"
              width={50}
              height={30}
              className="hover:scale-105 transition"
            />
            <Image
              src="/images/paypal.png"
              alt="Paypal"
              width={60}
              height={30}
              className="hover:scale-105 transition"
            />
          </div>

          
          <div className="flex flex-wrap items-center gap-4 justify-center">
            <span className="text-gray-700 text-sm font-medium">
              Get FreshCart
            </span>
            <a href="#">
              <Image
                src="/images/appstore.png"
                alt="App Store"
                width={120}
                height={40}
                className="hover:opacity-80 transition"
              />
            </a>
            <a href="#">
              <Image
                src="/images/googleplay.png"
                alt="Google Play"
                width={130}
                height={40}
                className="hover:opacity-80 transition"
              />
            </a>
          </div>
        </div>

      
        <div className="border-t mt-6 pt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} FreshCart. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
