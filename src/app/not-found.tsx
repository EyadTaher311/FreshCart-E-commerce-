"use client"
import Head from 'next/head';
import Link from 'next/link';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 - Page Not Found</title>
      </Head>
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
        <img
          src="/404.png"
          alt="404 Not Found"
          className="w-full max-w-md md:max-w-xl"
        />
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 mt-6">
          Oops! Page not found.
        </h1>
        <p className="text-gray-600 mt-2 text-center max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Go Back Home
        </Link>
      </div>
    </>
  );
}
