import React from 'react'
import { useForm } from 'react-hook-form';

const Rhookform = () => {

 let {
    register,
    handleSubmit,
    reset,
    formState:{ errors },
 } = useForm();

 const formSubmit = (data) =>{
    console.log(data);
    reset();
 }


  return (
     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

    <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
      React Hook Form
    </h1>

    <form onSubmit={handleSubmit (formSubmit)} className="space-y-5">

      {/* Product Name */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Product Name
        </label>
        <input
        {...register("productName")}
        
          type="text"
          placeholder="Enter product name"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Price */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Price
        </label>
        <input
         {...register("price")}
          type="number"
          placeholder="Enter price"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Category
        </label>

        <select 
         {...register("categery")}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>Select Category</option>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Furniture</option>
          <option>Books</option>
          <option>Sports</option>
        </select>
      </div>

      {/* Image URL */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Image URL
        </label>
        <input
         {...register("image")}
          type="text"
          placeholder="Paste image URL"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300"
      >
        CREATE PRODUCT
      </button>

    </form>

  </div>
</div>
  )
}

export default Rhookform