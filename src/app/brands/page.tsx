"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AxiosError } from 'axios';

type Brand = {
  _id: string;
  name: string;
  image: string;
};

type BrandDetails = {
  _id: string;
  name: string;
  image: string;
  description?: string;
  website?: string;
  createdAt?: string;
  updatedAt?: string;
};

const fetchBrands = async (): Promise<Brand[]> => {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands");
  if (!res.ok) {
    throw new Error("Failed to fetch brands");
  }
  const data = await res.json();
  return data.data;
};

const fetchBrandDetails = async (id: string): Promise<BrandDetails> => {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch brand details");
  }
  const data = await res.json();
  return data.data;
};

const BrandsPage: React.FC = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<BrandDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    const getBrands = async () => {
      try {
        const result = await fetchBrands();
        setBrands(result);
      } catch (err: unknown) {
        if(err instanceof AxiosError)
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getBrands();
  }, []);

  const handleBrandClick = async (id: string) => {
    setLoadingDetails(true);
    try {
      const brandDetails = await fetchBrandDetails(id);
      setSelectedBrand(brandDetails);
    } catch (err: unknown) {
      if (err instanceof AxiosError)
      setError(err.message);
    } finally {
      setLoadingDetails(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-emerald-600 text-xl font-semibold">Loading brands...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-600 text-xl">Error: {error}</p>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <h1 className="text-4xl font-bold text-center text-emerald-600 mb-10">
          Our Trusted Brands
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {brands.map((brand) => (
            <div
              key={brand._id}
              onClick={() => handleBrandClick(brand._id)}
              className="cursor-pointer group relative bg-white border border-emerald-100 rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <div className="p-6 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full border-4 border-emerald-600 overflow-hidden mb-4">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="absolute inset-0 bg-emerald-600 bg-opacity-90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <h2 className="text-white text-xl font-semibold tracking-wide">
                  {brand.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      
      {selectedBrand && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full relative overflow-auto max-h-[90vh]">
            <button
              onClick={() => setSelectedBrand(null)}
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 text-2xl font-bold"
              aria-label="Close modal"
            >
              &times;
            </button>

            {loadingDetails ? (
              <p className="text-center text-emerald-600 font-semibold">Loading details...</p>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-4 text-emerald-600 text-center">
                  {selectedBrand.name}
                </h2>
                <div className="w-40 h-40 rounded-full border-4 border-emerald-600 overflow-hidden mx-auto mb-4">
                  <Image
                    src={selectedBrand.image}
                    alt={selectedBrand.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {selectedBrand.description && (
                  <p className="text-center text-gray-700 mb-4">{selectedBrand.description}</p>
                )}

                {selectedBrand.website && (
                  <p className="text-center mb-4">
                    <a
                      href={selectedBrand.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 underline"
                    >
                      Visit Official Website
                    </a>
                  </p>
                )}

                <div className="text-gray-500 text-sm text-center space-y-1">
                  {selectedBrand.createdAt && (
                    <p>
                      <strong>Created At:</strong>{" "}
                      {new Date(selectedBrand.createdAt).toLocaleDateString()}
                    </p>
                  )}
                  {selectedBrand.updatedAt && (
                    <p>
                      <strong>Updated At:</strong>{" "}
                      {new Date(selectedBrand.updatedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default BrandsPage;
