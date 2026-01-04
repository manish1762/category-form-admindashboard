"use client";
import { useState } from "react";

function Form() {
  interface CategoryForm {
    name: string;
    slug: string;
    description: string;
    sortOrder: string;
    status: string;
    image: File | null;
  }

  const [form, setForm] = useState<CategoryForm>({
    name: "",
    slug: "",
    description: "",
    sortOrder: "",
    status: "active",
    image: null,
  });

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const name = e.target.value;
    const slug = name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
    setForm({ ...form, name, slug });
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const target = e.target as HTMLInputElement;
    const { name, value, files } = target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Category Data:", form);
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white border border-gray-200 shadow-md rounded-lg p-6 text-gray-900">
      <h2 className="text-2xl text-center font-semibold mb-6">
        Add Category
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Category Name */}
        <div>
          <label className="block font-medium mb-1">Category Name *</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-green-600 pointer-events-none">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                  d="M7 7h10l4 4-10 10L3 11l4-4z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="e.g. Furniture"
              value={form.name}
              onChange={handleNameChange}
              required
              className="w-full pl-10 border border-gray-300 bg-white text-gray-900 placeholder-gray-400 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Category Slug */}
        <div>
          <label className="block font-medium mb-1">Category Slug *</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-green-600 pointer-events-none">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                  d="M13.828 10.172a4 4 0 015.656 5.656l-3 3
                     a4 4 0 01-5.656-5.656" />
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                  d="M10.172 13.828a4 4 0 01-5.656-5.656l3-3
                     a4 4 0 015.656 5.656" />
              </svg>
            </span>
            <input
              type="text"
              value={form.slug}
              readOnly
              className="w-full pl-10 border border-gray-300 bg-gray-50 text-gray-900 rounded-md px-3 py-2"
            />
          </div>
          <p className="text-sm text-gray-500 mt-1">
            URL-friendly identifier (auto-generated from name)
          </p>
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium mb-1">Description</label>
          <div className="relative">
            <span className="absolute top-3 left-3 text-green-600 pointer-events-none">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                  d="M9 8h6M9 12h6M9 16h6M5 4h14v16H5z" />
              </svg>
            </span>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Category description"
              className="w-full pl-10 border border-gray-300 bg-white text-gray-900 placeholder-gray-400 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Category Image */}
        <div>
          <label className="block font-medium mb-1">Category Image</label>
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-white">
            <label
              htmlFor="image"
              className="px-3 py-1 border rounded-md bg-gray-100 cursor-pointer"
            >
              Choose File
            </label>
            <span className="ml-3 text-sm text-gray-500">
              {form.image ? form.image.name : "No file chosen"}
            </span>
            <input
              id="image"
              type="file"
              name="image"
              className="hidden"
              onChange={handleChange}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Upload a category image (Max 5MB)
          </p>
        </div>

        {/* Sort Order & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Sort Order */}
          <div>
            <label className="block font-medium mb-1">Sort Order *</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-green-600 pointer-events-none">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                    d="M8 7l4-4 4 4M16 17l-4 4-4-4" />
                </svg>
              </span>
              <input
                type="number"
                name="sortOrder"
                value={form.sortOrder}
                onChange={handleChange}
                className="w-full pl-10 border border-gray-300 bg-white text-gray-900 rounded-md px-3 py-2"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block font-medium mb-1">Status *</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-green-600 pointer-events-none">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                    d="M12 8a4 4 0 100 8 4 4 0 000-8z" />
                  <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                    d="M2 12h2m16 0h2M12 2v2m0 16v2" />
                </svg>
              </span>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full pl-10 border border-gray-300 bg-white text-gray-900 rounded-md px-3 py-2"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            className="px-4 py-2 bg-gray-300 rounded-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded-md"
          >
            Save Category
          </button>
        </div>

      </form>
    </div>
  );
}

export default Form;
