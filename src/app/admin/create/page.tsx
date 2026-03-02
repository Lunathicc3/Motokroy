"use client";

import { useState } from "react";
import { FiUpload, FiX } from "react-icons/fi";

export default function CreateAuctionPage() {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    startingPrice: "",
    reservePrice: "",
    auctionDuration: "7",
    description: "",
    mileage: "",
    condition: "Excellent",
    color: "",
    transmission: "",
    fuelType: "",
  });

  const [images, setImages] = useState<string[]>([]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          setImages((prev) => [...prev, event.target?.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Publishing auction:", formData, images);
    alert("Auction published successfully!");
  };

  return (
    <main className="bg-luxury-black min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif font-bold text-luxury-white mb-2">
          Create Auction
        </h1>
        <p className="text-luxury-white/60 mb-8">List a new premium vehicle</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="glass-effect p-8 rounded-lg border border-luxury-gold/20">
            <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-6">
              Basic Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Brand *
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  placeholder="e.g., Ferrari"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Model *
                </label>
                <input
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleInputChange}
                  placeholder="e.g., F8 Tributo"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Year *
                </label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Mileage (miles) *
                </label>
                <input
                  type="number"
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleInputChange}
                  placeholder="0"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Color
                </label>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleInputChange}
                  placeholder="e.g., Rosso Corsa"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Condition *
                </label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleInputChange}
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition cursor-pointer"
                >
                  <option>Factory New</option>
                  <option>Pristine</option>
                  <option>Excellent</option>
                  <option>Very Good</option>
                </select>
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Transmission
                </label>
                <input
                  type="text"
                  name="transmission"
                  value={formData.transmission}
                  onChange={handleInputChange}
                  placeholder="e.g., 7-Speed DCT"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Fuel Type
                </label>
                <input
                  type="text"
                  name="fuelType"
                  value={formData.fuelType}
                  onChange={handleInputChange}
                  placeholder="e.g., Gasoline"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                />
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="glass-effect p-8 rounded-lg border border-luxury-gold/20">
            <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-6">
              Pricing & Auction Duration
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Starting Bid *
                </label>
                <input
                  type="number"
                  name="startingPrice"
                  value={formData.startingPrice}
                  onChange={handleInputChange}
                  placeholder="$"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Reserve Price (optional)
                </label>
                <input
                  type="number"
                  name="reservePrice"
                  value={formData.reservePrice}
                  onChange={handleInputChange}
                  placeholder="$"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Auction Duration (days) *
                </label>
                <select
                  name="auctionDuration"
                  value={formData.auctionDuration}
                  onChange={handleInputChange}
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition cursor-pointer"
                >
                  <option value="1">1 day</option>
                  <option value="3">3 days</option>
                  <option value="5">5 days</option>
                  <option value="7">7 days</option>
                  <option value="10">10 days</option>
                  <option value="14">14 days</option>
                </select>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="glass-effect p-8 rounded-lg border border-luxury-gold/20">
            <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-6">
              Description
            </h2>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the vehicle condition, history, and special features..."
              rows={8}
              className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition resize-none"
            />
          </div>

          {/* Images */}
          <div className="glass-effect p-8 rounded-lg border border-luxury-gold/20">
            <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-6">
              Vehicle Images
            </h2>

            <div className="mb-8">
              <label className="border-2 border-dashed border-luxury-gold/50 rounded-lg p-8 flex items-center justify-center cursor-pointer hover:border-luxury-gold transition group">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="text-center">
                  <FiUpload className="mx-auto mb-2 text-luxury-gold group-hover:scale-110 transition" size={32} />
                  <p className="text-luxury-white font-semibold mb-1">
                    Drop images here or click to browse
                  </p>
                  <p className="text-luxury-white/60 text-sm">
                    PNG, JPG, GIF up to 10MB. Minimum 3 images recommended.
                  </p>
                </div>
              </label>
            </div>

            {/* Image Preview */}
            {images.length > 0 && (
              <div>
                <p className="text-luxury-white font-semibold mb-4">
                  {images.length} image(s) uploaded
                </p>
                <div className="grid grid-cols-4 gap-4">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative group">
                      <img
                        src={img}
                        alt={`Preview ${idx + 1}`}
                        className="w-full h-24 object-cover rounded border border-luxury-gold/30"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                      >
                        <FiX size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-6">
            <button type="submit" className="btn-primary flex-1">
              Publish Auction
            </button>
            <button type="button" className="btn-secondary flex-1">
              Save as Draft
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
