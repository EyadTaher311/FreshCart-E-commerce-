"use client"

import React, { useEffect, useState } from 'react';
import { AxiosError } from 'axios';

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
  subcategories?: SubCategory[];
};

interface CategoryDetailProps {
  id: string;
}

const fetchCategoryById = async (id: string): Promise<Category> => {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`);
  if (!res.ok) {
    throw new Error(`Failed to Show category ${id}: ${res.status} ${res.statusText}`);
  }
  const json = await res.json();
  // Assume API returns { data: { …category fields… } }
  return json.data;
};

const CategoryDetail: React.FC<CategoryDetailProps> = ({ id }) => {
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCategory = async () => {
      try {
        const cat = await fetchCategoryById(id);
        setCategory(cat);
      } catch (err: unknown) {
        if(err instanceof AxiosError)
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    loadCategory();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-emerald-600 text-xl font-semibold">Loading category...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
        <p className="text-red-500 text-lg font-medium">Error: {error}</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-gray-600 text-lg">Category not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg overflow-hidden mt-8">
      {category.image ? (
        <div className="w-full h-64 overflow-hidden">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="w-full h-64 flex items-center justify-center bg-emerald-100">
          <span className="text-emerald-600 font-semibold text-2xl">
            No Image Available
          </span>
        </div>
      )}

      <div className="p-6">
        <h1 className="text-3xl font-bold text-emerald-600 mb-4">{category.name}</h1>
        {category.description && (
          <p className="text-gray-700 mb-6">{category.description}</p>
        )}

        {category.subcategories && category.subcategories.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold text-emerald-700 mb-3">Subcategories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {category.subcategories.map((sub) => (
                <div
                  key={sub._id}
                  className="border border-emerald-200 rounded-lg p-4 flex flex-col items-center hover:shadow-lg transition"
                >
                  {sub.image ? (
                    <img
                      src={sub.image}
                      alt={sub.name}
                      className="w-20 h-20 object-contain mb-2"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-emerald-100 flex items-center justify-center mb-2 rounded-full">
                      <span className="text-emerald-600">No Image</span>
                    </div>
                  )}
                  <span className="text-lg font-medium text-emerald-700">{sub.name}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryDetail;
