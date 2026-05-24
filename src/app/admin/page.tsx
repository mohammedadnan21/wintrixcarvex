"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { categories } from "@/data/categories";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  featured: boolean;
}

const ADMIN_PASSWORD = "wintrix2026";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
    featured: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem("wintrix_products");
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      fetch("/api/products")
        .then((r) => r.json())
        .then((data) => {
          setProducts(data);
          localStorage.setItem("wintrix_products", JSON.stringify(data));
        });
    }
  }, []);

  const saveProducts = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    localStorage.setItem("wintrix_products", JSON.stringify(updatedProducts));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Incorrect password. Please try again.");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Image too large! Please use an image under 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImagePreview(base64);
      setFormData({ ...formData, image: base64 });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...p,
              name: formData.name,
              category: formData.category,
              price: Number(formData.price),
              description: formData.description,
              image: formData.image || p.image,
              featured: formData.featured,
            }
          : p
      );
      saveProducts(updated);
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        name: formData.name,
        category: formData.category,
        price: Number(formData.price),
        description: formData.description,
        image: formData.image || "/products/default.jpg",
        featured: formData.featured,
      };
      saveProducts([...products, newProduct]);
    }
    setSuccessMessage(editingProduct ? "Product updated!" : "Product added!");
    setTimeout(() => setSuccessMessage(""), 3000);
    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: "", category: "", price: "", description: "", image: "", featured: false });
    setImagePreview("");
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      description: product.description,
      image: product.image,
      featured: product.featured,
    });
    setImagePreview(product.image);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      saveProducts(products.filter((p) => p.id !== id));
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="pt-24 pb-20 px-4 flex items-center justify-center min-h-screen">
        <div className="max-w-md w-full p-8 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
          <h1 className="text-2xl font-bold text-center gold-text-gradient mb-6">Admin Panel</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setLoginError(""); }}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none"
            />
            {loginError && (
              <p className="text-red-400 text-sm text-center">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full px-6 py-3 gold-gradient text-black font-bold rounded-full"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold gold-text-gradient font-[family-name:var(--font-playfair)]">
            Admin Panel
          </h1>
          <button
            onClick={() => { setShowForm(true); setEditingProduct(null); }}
            className="px-6 py-3 gold-gradient text-black font-bold rounded-full"
          >
            + Add Product
          </button>
        </div>

        {successMessage && (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-center font-semibold">
            {successMessage}
          </div>
        )}

        {/* Product Form Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <button onClick={resetForm} className="text-[#a0a0a0] hover:text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Category *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#a0a0a0] mb-1">Product Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-[#d4af37] file:text-black file:font-semibold"
                  />
                  {imagePreview && (
                    <div className="mt-3 relative w-32 h-32 rounded-lg overflow-hidden border border-[#2a2a2a]">
                      <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#d4af37]"
                  />
                  <label htmlFor="featured" className="text-sm text-[#a0a0a0]">
                    Show on homepage (Featured)
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 gold-gradient text-black font-bold rounded-full"
                >
                  {editingProduct ? "Update Product" : "Add Product"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Products List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4"
            >
              <div className="aspect-video bg-[#141414] rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                {product.image && product.image.startsWith("data:") ? (
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                ) : (
                  <div className="text-4xl opacity-30">🪨</div>
                )}
                {product.featured && (
                  <div className="absolute top-2 right-2 px-2 py-1 bg-[#d4af37] text-black text-xs font-bold rounded-full">
                    Featured
                  </div>
                )}
              </div>
              <h3 className="font-semibold text-white text-sm">{product.name}</h3>
              <p className="text-xs text-[#a0a0a0] capitalize">{product.category.replace("_", " ")}</p>
              <p className="text-[#d4af37] font-bold mt-1">₹{product.price.toLocaleString()}</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleEdit(product)}
                  className="flex-1 px-3 py-2 border border-[#d4af37] text-[#d4af37] text-xs rounded-lg hover:bg-[#d4af37]/10"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="flex-1 px-3 py-2 border border-red-500 text-red-400 text-xs rounded-lg hover:bg-red-500/10"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#a0a0a0]">No products yet. Click &quot;+ Add Product&quot; to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
