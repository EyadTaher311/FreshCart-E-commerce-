import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AxiosError } from 'axios';

type Brand = {
  _id: string;
  name: string;
  image: string;
};

const fetchBrandById = async (id: string): Promise<Brand> => {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`);
  if (!res.ok) {
    throw new Error('Failed to Show brand');
  }
  const data = await res.json();
  return data.data;
};

const BrandDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const [brand, setBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getBrand = async () => {
      try {
        const result = await fetchBrandById(id);
        setBrand(result);
      } catch (err:unknown) {
        if (err instanceof AxiosError)
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getBrand();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-emerald-600 text-xl font-semibold">Loading brand...</p>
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

  if (!brand) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 text-xl">Brand not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-emerald-600 mb-10">
        {brand.name}
      </h1>

      <div className="flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border-4 border-emerald-600 overflow-hidden mb-4">
          <Image
            src={brand.image}
            alt={brand.name}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <p className="text-center text-lg text-gray-700">
        Detailed information about {brand.name} will be displayed here.
      </p>
    </div>
  );
};

export default BrandDetailPage;
