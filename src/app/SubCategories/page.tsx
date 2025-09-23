"use client";

import React, { useEffect, useState } from "react";
import { AxiosError } from 'axios';

type SubCategory = {
  _id: string;
  name: string;
  image?: string;
};

const SubcategoriesPage: React.FC = () => {
  const [subcategories, setSubcategories] = useState<SubCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        const res = await fetch(
          "https://ecommerce.routemisr.com/api/v1/subcategories"
        );
        if (!res.ok) throw new Error("Failed to fetch subcategories");
        const json = await res.json();
        setSubcategories(json.data);
      } catch (err: unknown) {
        if(err instanceof AxiosError)
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSubcategories();
  }, []);

  if (loading)
    return (
      <p className="text-center text-emerald-600 mt-10 text-xl font-semibold">
        Loading subcategories...
      </p>
    );

  if (error)
    return (
      <p className="text-center text-red-500 mt-10 text-lg font-medium">
        Error: {error}
      </p>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <h1 className="text-4xl font-bold text-center text-emerald-600 mb-10">
        All Subcategories
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {subcategories.map((sub) => (
          <div
            key={sub._id}
            className="cursor-pointer group relative rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition border border-emerald-100"
          >
            <div className="w-full h-48 overflow-hidden">
              {sub.image ? (
                <img
                  src={sub.image}
                  alt={sub.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-emerald-100">
                  <span className="text-emerald-600 font-semibold">No Image</span>
                </div>
              )}
            </div>
            <div className="p-4 text-center">
              <h2 className="text-xl font-semibold text-emerald-700 group-hover:text-emerald-800 transition">
                {sub.name}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubcategoriesPage;
