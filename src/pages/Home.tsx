import { IceCream, MapPin, Users, Star, Menu, X } from "lucide-react";
import { useState } from "react";
import iceHeroImg from "../assets/product/ice-cream-hero.jpg";
import vanillaImg from "../assets/product/vanilla-ice-cream.jpg";
import chocolateImg from "../assets/product/chocolate-ice-cream.jpg";
import strawberryImg from "../assets/product/strawberry-ice-cream.jpg";
import mintImg from "../assets/product/mint-ice-cream.jpg";
import caramelImg from "../assets/product/caramel-ice-cream.jpg";
import mangoImg from "../assets/product/mango-ice-cream.jpg";
import { nav, u } from "framer-motion/client";
import { useNavigate } from "react-router";

const products = [
  {
    id: "1",
    name: "Classic Vanilla",
    description: "Smooth and creamy Madagascar vanilla bean ice cream",
    price: 4.50,
    image: vanillaImg,
  },
  {
    id: "2",
    name: "Double Chocolate",
    description: "Rich dark chocolate ice cream with chocolate chips",
    price: 5.00,
    image: chocolateImg,
  },
  {
    id: "3",
    name: "Strawberry Delight",
    description: "Fresh strawberry ice cream with real fruit pieces",
    price: 4.75,
    image: strawberryImg,
  },
  {
    id: "4",
    name: "Mint Chocolate Chip",
    description: "Cool mint ice cream loaded with chocolate chips",
    price: 5.00,
    image: mintImg,
  },
  {
    id: "5",
    name: "Caramel Swirl",
    description: "Creamy vanilla with ribbons of caramel sauce",
    price: 5.25,
    image: caramelImg,
  },
  {
    id: "6",
    name: "Mango Sorbet",
    description: "Refreshing tropical mango sorbet, dairy-free",
    price: 4.50,
    image: mangoImg,
  },
];

const reviews = [
  {
    name: "Sarah Johnson",
    rating: 5,
    comment: "Best ice cream in town! The mint chocolate chip is absolutely amazing.",
    date: "2 days ago",
  },
  {
    name: "Mike Chen",
    rating: 5,
    comment: "Love the variety and quality. Staff is always friendly and welcoming!",
    date: "1 week ago",
  },
  {
    name: "Emily Rodriguez",
    rating: 5,
    comment: "My kids' favorite spot! Clean, colorful, and delicious treats every time.",
    date: "2 weeks ago",
  },
];

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: "", review: "" });

  const navigate = useNavigate();
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${reviewForm.name} for your review!`);
    setReviewForm({ name: "", review: "" });
  };
// bg-fff4ff
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <button 
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-2 font-bold text-xl"
            >
              <IceCream className="h-6 w-6 text-purple-600" />
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                Scoops & Smiles
              </span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              <button
                onClick={() => scrollToSection('hero')}
                className="px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
              >
                Reviews
              </button>
              <button
                onClick={() => navigate('/signin')}
                className="ml-2 px-6 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 font-semibold transition-all"
              >
                Login
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-800"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              <button
                onClick={() => scrollToSection('hero')}
                className="block w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="block w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="block w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
              >
                Reviews
              </button>
              <button
                onClick={() => alert('Navigate to login page')}
                className="block w-full text-left px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 font-semibold transition-all"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={iceHeroImg}
            alt="Colorful Ice Cream"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/60 to-transparent" />
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Scoops & Smiles
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Handcrafted ice cream made fresh daily at all our locations
            </p>
            <button
              onClick={() => scrollToSection('menu')}
              className="inline-flex items-center gap-2 px-8 py-3 text-lg rounded-lg bg-purple-600 text-white hover:bg-purple-700 font-semibold transition-all"
            >
              <IceCream className="h-5 w-5" />
              Explore Menu
            </button>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Ice Cream Menu</h2>
          <p className="text-xl text-gray-600">Premium flavors crafted with love</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-lg border bg-white text-gray-800 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
                  <div className="text-xl font-bold text-purple-600">${product.price.toFixed(2)}</div>
                </div>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <button className="w-full px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 font-semibold transition-all">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">About Our Ice Cream Shop</h2>
              <p className="text-xl text-gray-600">Serving happiness since 1995</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="rounded-lg border bg-white text-gray-800 shadow-sm text-center p-6">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <h3 className="text-xl font-semibold mb-2">Multiple Locations</h3>
                <p className="text-gray-600">Find us in 15+ locations across the city</p>
              </div>

              <div className="rounded-lg border bg-white text-gray-800 shadow-sm text-center p-6">
                <IceCream className="h-12 w-12 mx-auto mb-4 text-pink-500" />
                <h3 className="text-xl font-semibold mb-2">50+ Flavors</h3>
                <p className="text-gray-600">Constantly rotating seasonal and classic flavors</p>
              </div>

              <div className="rounded-lg border bg-white text-gray-800 shadow-sm text-center p-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-blue-500" />
                <h3 className="text-xl font-semibold mb-2">Family Owned</h3>
                <p className="text-gray-600">Proudly serving our community for 28 years</p>
              </div>
            </div>

            <div className="rounded-lg border bg-white text-gray-800 shadow-sm p-8">
              <h3 className="text-2xl font-bold mb-4">Our Story</h3>
              <p className="text-gray-600 mb-4">
                Founded in 1995, Scoops & Smiles began as a small family ice cream shop with a simple mission: 
                to create the most delicious, highest-quality ice cream using only the finest ingredients.
              </p>
              <p className="text-gray-600 mb-4">
                Today, we operate multiple branches across the region, but our commitment remains unchanged. 
                Every scoop is made fresh daily in small batches, ensuring maximum flavor and quality.
              </p>
              <p className="text-gray-600">
                We source local dairy, real fruits, and premium ingredients to craft ice cream that brings 
                joy to families, friends, and ice cream lovers of all ages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">We love hearing from our happy customers!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {reviews.map((review, index) => (
              <div key={index} className="rounded-lg border bg-white text-gray-800 shadow-sm p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h4 className="text-lg font-semibold mb-1">{review.name}</h4>
                <p className="text-sm text-gray-500 mb-3">{review.date}</p>
                <p className="text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border bg-white text-gray-800 shadow-sm p-6">
            <h3 className="text-xl font-semibold mb-2">Leave a Review</h3>
            <p className="text-sm text-gray-600 mb-6">Share your experience with us</p>
            
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={reviewForm.name}
                  onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div>
                <textarea
                  placeholder="Your review..."
                  value={reviewForm.review}
                  onChange={(e) => setReviewForm({ ...reviewForm, review: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 font-semibold transition-all"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <IceCream className="h-6 w-6 text-purple-600" />
            <span className="font-bold text-xl bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Scoops & Smiles
            </span>
          </div>
          <p className="text-gray-600 mb-2">Multiple locations serving you daily</p>
          <p className="text-sm text-gray-600">Open Daily: 10 AM - 10 PM</p>
          <p className="text-sm text-gray-600 mt-4">
            © 2024 Scoops & Smiles. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;