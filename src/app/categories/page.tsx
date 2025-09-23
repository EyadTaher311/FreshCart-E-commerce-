"use client";
import React, { useEffect, useState } from "react";
import { AxiosError } from 'axios';
import  Image  from 'next/image';


type SubCategory = {
  _id: string;
  name: string;
  image?: string;
};

type Category = {
  _id: string;
  name: string;
  image?: string;
  slug?: string;
  description?: string;
};

const fetchCategories = async (): Promise<Category[]> => {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
  if (!res.ok) throw new Error("Failed to fetch categories");
  const json = await res.json();
  return json.data;
};

const fetchSubcategories = async (categoryId: string): Promise<SubCategory[]> => {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`);
  if (!res.ok) throw new Error("Failed to fetch subcategories");
  const json = await res.json();
  return json.data;
};

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [subcategories, setSubcategories] = useState<SubCategory[]>([]);
  const [subLoading, setSubLoading] = useState(false);
  const [subError, setSubError] = useState<string | null>(null);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (err: unknown) {
        if(err instanceof AxiosError)
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadCategories();
  }, []);

  const handleCategoryClick = async (id: string) => {
    setSelectedCategoryId(id);
    setSubcategories([]);
    setSubError(null);
    setSubLoading(true);
    try {
      const data = await fetchSubcategories(id);
      setSubcategories(data);
    } catch (err: unknown) {
      if(err instanceof AxiosError)
      setSubError(err.message);
    } finally {
      setSubLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-12 text-emerald-600 font-semibold text-xl">Loading categories...</p>;
  if (error) return <p className="text-center mt-12 text-red-500 font-medium">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <h1 className="text-4xl font-bold text-center text-emerald-600 mb-10">Explore Categories</h1>

      {/* Categories grid */}
      <div className="max-w-7xl cursor-pointer mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categories.map((cat) => (
          <div
            key={cat._id}
            onClick={() => handleCategoryClick(cat._id)}
            className="cursor-pointer group relative rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition border border-emerald-100"
          >
            <div className="w-full h-48 overflow-hidden">
              {cat.image ? (
                <Image
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-emerald-100">
                  <span className="text-emerald-600 font-semibold">No Image</span>
                </div>
              )}
            </div>
            <div className="p-4 text-center">
              <h2 className="text-xl font-semibold text-emerald-700 group-hover:text-emerald-800 transition">{cat.name}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Subcategories */}
      {selectedCategoryId && (
        <div className="max-w-5xl mx-auto mt-16 p-6 bg-white rounded-xl shadow-md">
          {subLoading && <p className= "cursor-pointer  text-emerald-600 text-xl font-semibold text-center">Loading subcategories...</p>}
          {subError && <p className="text-red-500 text-center font-medium">{subError}</p>}

          {!subLoading && subcategories.length === 0 && !subError && (
            <p className="text-center text-gray-600">No subcategories available for this category.</p>
          )}

          <div className="grid  cursor-pointer grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {subcategories.map((sub) => (
              <div key={sub._id} className="p-4 border border-emerald-200 rounded-lg shadow-sm hover:shadow-md transition">
                {sub.image ? (
                  <img src={sub.image} alt={sub.name} className="w-full h-24 object-contain mb-2" />
                ) : (
                  <div className="w-full h-24 bg-emerald-100 flex items-center justify-center rounded-md mb-2">
                    <span className="text-emerald-600">No Image</span>
                  </div>
                )}
                <p className="text-center text-emerald-700 font-medium">{sub.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesPage;
