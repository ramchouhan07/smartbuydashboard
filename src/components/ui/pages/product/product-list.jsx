// Install axios first
// npm install axios

import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Trash2, Upload, Star, Package } from 'lucide-react';
import { useParams } from 'react-router-dom';

export default function ProductDashboard() {
  const [products, setProducts] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const { id } = useParams();
console.log('Shop ID =>', id);
  // React Hook Form
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      quantity: '',
      price: '',
      discount: '',
      expiryDate: '',
      image: null,
      rating: '5',
      inStock: 'in-stock',
    },
  });

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setValue('image', file);

      const reader = new FileReader();

      reader.onloadend = () => {
        setImagePreview(reader.result);
      };

      reader.readAsDataURL(file);
    }
  };

  // Submit form
  const onSubmit = async (data) => {
   
    console.log('Form data received:', data);

    try {
      // FormData create
      const formData = new FormData();

      formData.append('name', data.name);
      formData.append('quantity', data.quantity);
      formData.append('price', data.price);
      formData.append('discount', data.discount);
      formData.append('expiryDate', data.expiryDate);
      formData.append('rating', data.rating);
      formData.append('inStock', data.inStock);

      // image append
      if (data.image) {
        formData.append('image', data.image);
      }

      console.log('FormData entries:', Array.from(formData.entries()));
      console.log('FormData =>', formData.name);

      // API call
      const response = await axios.post(
        `http://localhost:8000/api/v1/shops/shop/${id}/product`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      console.log('API Response =>', response.data);

      // UI update
      const newProduct = {
        id: Date.now(),
        ...data,
        image: imagePreview,
        quantity: parseInt(data.quantity),
        price: parseFloat(data.price),
        discount: parseFloat(data.discount) || 0,
        rating: parseFloat(data.rating),
      };

      setProducts((prev) => [newProduct, ...prev]);

      // Reset form
      reset();
      setImagePreview(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      alert('Product Added Successfully');
    } catch (error) {
      console.log(error);

      alert('API Error');
    }
  };

  // Delete product
  const handleDelete = (id) => {
    setProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
  };

  // Final price
  const calculateFinalPrice = (price, discount) => {
    return (price - (price * discount) / 100).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Package className="w-8 h-8 text-emerald-400" />

          <h1 className="text-4xl font-bold text-white tracking-tight">
            Product Manager
          </h1>
        </div>

        <p className="text-slate-400 text-sm">
          Add and manage your product inventory with ease
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 shadow-xl sticky top-6">
            <h2 className="text-xl font-bold text-white mb-6">
              Add Product
            </h2>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
            >
              {/* Product Name */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  placeholder="Enter product name"
                  {...register('name', {
                    required: 'Product name is required',
                  })}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white"
                />

                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Quantity
                </label>

                <input
                  type="number"
                  placeholder="0"
                  {...register('quantity', {
                    required: 'Quantity is required',
                  })}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Price
                </label>

                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  {...register('price', {
                    required: 'Price is required',
                  })}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white"
                />
              </div>

              {/* Discount */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Discount (%)
                </label>

                <input
                  type="number"
                  step="0.01"
                  placeholder="0"
                  {...register('discount')}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white"
                />
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Expiry Date
                </label>

                <input
                  type="date"
                  {...register('expiryDate', {
                    required: 'Expiry date is required',
                  })}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white"
                />
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Rating
                </label>

                <select
                  {...register('rating')}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white"
                >
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      {r} Star
                    </option>
                  ))}
                </select>
              </div>

              {/* Stock */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Stock Status
                </label>

                <select
                  {...register('inStock')}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white"
                >
                  <option value="in-stock">In Stock</option>

                  <option value="out-of-stock">
                    Out of Stock
                  </option>
                </select>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Product Image
                </label>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-600 rounded-lg p-4 text-center cursor-pointer hover:border-emerald-400 transition"
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="text-slate-400">
                      <Upload className="w-6 h-6 mx-auto mb-2" />

                      <p className="text-xs">
                        Click to upload image
                      </p>
                    </div>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold py-2.5 rounded-lg"
              >
                Add Product
              </button>
            </form>
          </div>
        </div>

        {/* Product Table */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-xl font-bold text-white">
                Products ({products.length})
              </h2>
            </div>

            {products.length === 0 ? (
              <div className="p-12 text-center">
                <Package className="w-12 h-12 text-slate-600 mx-auto mb-4" />

                <p className="text-slate-400">
                  No products added yet
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-slate-300">
                        Name
                      </th>

                      <th className="px-6 py-3 text-left text-slate-300">
                        Price
                      </th>

                      <th className="px-6 py-3 text-left text-slate-300">
                        Rating
                      </th>

                      <th className="px-6 py-3 text-center text-slate-300">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((product) => (
                      <tr
                        key={product.id}
                        className="border-b border-slate-700"
                      >
                        <td className="px-6 py-4 text-white">
                          {product.name}
                        </td>

                        <td className="px-6 py-4 text-slate-300">
                          ₹{product.price}
                        </td>

                        <td className="px-6 py-4 text-slate-300">
                          {product.rating}
                        </td>

                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() =>
                              handleDelete(product.id)
                            }
                            className="text-red-400"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}