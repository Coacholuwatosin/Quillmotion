/**
 * Single source of truth for stats, reviews, and portfolio videos shown on
 * the site. Edit the values below whenever you have real numbers or
 * testimonials, then commit and push, Vercel redeploys automatically.
 * Nothing in this file is ever sent to the browser directly, only the JSON
 * built from it (via stats.js/reviews.js/portfolio.js) is, so the raw data
 * here stays out of page source / dev tools Sources tab.
 *
 * Filename starts with an underscore so Vercel doesn't treat it as its own
 * API route, it's only ever imported by the other files in this folder.
 */

const STATS = [
  { label: "Videos delivered", value: 87, suffix: "" },
  { label: "Average rating", value: 4.9, suffix: "/5" },
  { label: "Brands & creators served", value: 60, suffix: "+" },
  { label: "Avg. turnaround", value: 3, suffix: " days" },
  { label: "Repeat client rate", value: 78, suffix: "%" },
];

const PORTFOLIO = [
  { src: "active-face-boost-oil.mp4", caption: "Active Face Boost Oil", category: "Skincare" },
  { src: "avocado-nourishing-scalp.mp4", caption: "Avocado Nourishing Scalp Treatment", category: "Skincare" },
  { src: "blore-uv-face-product.mp4", caption: "Blore UV Face Protection", category: "Skincare" },
  { src: "elementre-product.mp4", caption: "Elementre Skincare", category: "Skincare" },
  { src: "express-collagen-products.mp4", caption: "Express Collagen", category: "Skincare" },
  { src: "leevs-vitamin-face-wash.mp4", caption: "Leevs Vitamin Face Wash", category: "Skincare" },
  { src: "medicube-collagen-capsule-cream.mp4", caption: "Medicube Collagen Capsule Cream", category: "Skincare" },
  { src: "neolife-treatment.mp4", caption: "NeoLife Treatment", category: "Skincare" },
  { src: "neol-skincare-product.mp4", caption: "NeoL Skincare", category: "Skincare" },
  { src: "ogee-skin-enhancer.mp4", caption: "Ogee Skin Enhancer", category: "Skincare" },
  { src: "ritual-face-serum.mp4", caption: "Ritual Face Serum", category: "Skincare" },
  { src: "ace-estate.mp4", caption: "Ace Estate", category: "Real Estate" },
  { src: "bottled-water-2.mp4", caption: "Bottled Water Ad", category: "Drinks" },
  { src: "bottled-water-3.mp4", caption: "Bottled Water Ad", category: "Drinks" },
  { src: "coca-cola-drink.mp4", caption: "Coca-Cola Drink", category: "Drinks" },
  { src: "drink-3.mp4", caption: "Drink Ad", category: "Drinks" },
  { src: "dudu-drink.mp4", caption: "Dudu Drink", category: "Drinks" },
  { src: "estate-4.mp4", caption: "Estate Showcase", category: "Real Estate" },
  { src: "estate-5.mp4", caption: "Samana Golf Views", category: "Real Estate" },
  { src: "event-centre-1.mp4", caption: "Event Centre Showcase", category: "Event Centre" },
  { src: "fashion-watch-0.mp4", caption: "Luxury Watch", category: "Fashion" },
  { src: "fashion-watch-1.mp4", caption: "Streetwear Ad", category: "Fashion" },
  { src: "fashion-watch-2.mp4", caption: "Watch Showcase", category: "Fashion" },
  { src: "fashion-watch-3.mp4", caption: "Sneaker Showcase", category: "Fashion" },
  { src: "fashion-watch-4.mp4", caption: "T-Shirt Collection", category: "Fashion" },
  { src: "fashion-watch-5.mp4", caption: "Apparel Collection", category: "Fashion" },
  { src: "fashion-watch-6.mp4", caption: "Sneaker Campaign", category: "Fashion" },
  { src: "fashion-watch-7.mp4", caption: "Sneaker Ad", category: "Fashion" },
  { src: "fashion-watch-8.mp4", caption: "Watch Campaign", category: "Fashion" },
  { src: "fashion-watch-9.mp4", caption: "Fashion Store Promo", category: "Fashion" },
  { src: "food-1.mp4", caption: "Food Promo", category: "Food" },
  { src: "food-2.mp4", caption: "Food Promo", category: "Food" },
  { src: "food-3.mp4", caption: "Food Promo", category: "Food" },
  { src: "food-4.mp4", caption: "Food Promo", category: "Food" },
  { src: "greendale-estate.mp4", caption: "Greendale Estate", category: "Real Estate" },
  { src: "hfre-properties.mp4", caption: "HFRE Properties", category: "Real Estate" },
  { src: "home-estate-8.mp4", caption: "Home Showcase", category: "Real Estate" },
  { src: "hotel-3.mp4", caption: "Hotel Showcase", category: "Hotel" },
  { src: "hotel-4.mp4", caption: "Hotel Showcase", category: "Hotel" },
  { src: "humm-drink.mp4", caption: "Humm Drink", category: "Drinks" },
  { src: "lemon-soda-drink.mp4", caption: "Lemon Soda Drink", category: "Drinks" },
  { src: "mercure-hotel.mp4", caption: "Mercure Hotel", category: "Hotel" },
  { src: "nestlay-hotel.mp4", caption: "Nestlay Hotel", category: "Hotel" },
  { src: "omni-bottled-water.mp4", caption: "Omni Bottled Water", category: "Drinks" },
  { src: "palace-lawns-banquets.mp4", caption: "The Palace Lawns & Banquets", category: "Event Centre" },
  { src: "parago-hotel-resort.mp4", caption: "Parago Hotel & Resort", category: "Hotel" },
  { src: "pnf-event-centre.mp4", caption: "PNF Event Centre", category: "Event Centre" },
  { src: "princess-hotels-resort.mp4", caption: "Princess Hotels & Resort", category: "Hotel" },
  { src: "pure-veg-restaurant.mp4", caption: "Pure Veg Restaurant", category: "Restaurant" },
  { src: "raw-pressery-drink.mp4", caption: "Raw Pressery Drink", category: "Drinks" },
  { src: "restaurant-2.mp4", caption: "Restaurant Promo", category: "Restaurant" },
  { src: "sahaj-panoramic-homes.mp4", caption: "Sahaj Panoramic Homes", category: "Real Estate" },
  { src: "seven-hills-bottled-water.mp4", caption: "Seven Hills Bottled Water", category: "Drinks" },
  { src: "svaggy-food.mp4", caption: "Svaggy Food", category: "Food" },
  { src: "ultra-bottled-water.mp4", caption: "Ultra Bottled Water", category: "Drinks" },
];

const REVIEWS = [
  {
    name: "Amara Chen",
    role: "Founder",
    rating: 5,
    quote: "The product launch video looked like it came from an agency ten times our budget. Turnaround was insanely fast.",
    result: "3.2x more add-to-carts in launch week",
    avatar: "avatar-amara-chen.png",
  },
  {
    name: "Daniel Osei",
    role: "Content Creator",
    rating: 5,
    quote: "I've tried a few AI video services and this is the first one that actually understood my brand voice from a single brief.",
    result: "Avg. watch time up 41%",
    avatar: "avatar-daniel-osei.png",
  },
  {
    name: "Priya Nathan",
    role: "Marketing Lead",
    rating: 5,
    quote: "We needed 12 product videos in a week for a seasonal campaign. Delivered on time, on brand, no revisions needed.",
    result: "12 videos delivered in 6 days",
    avatar: "avatar-priya-nathan.png",
  },
  {
    name: "Marcus Webb",
    role: "Independent Musician",
    rating: 4,
    quote: "Great value for a solo artist who can't afford a full production team. The revision process was smooth and easy.",
    result: "Music video used across 3 platforms",
    avatar: "avatar-marcus-webb.png",
  },
  {
    name: "Sofia Reyes",
    role: "Founder",
    rating: 5,
    quote: "Premium quality without the premium agency price tag. Our brand video became our top-performing ad creative.",
    result: "Lowered cost-per-view by 58%",
    avatar: "avatar-sofia-reyes.png",
  },
  {
    name: "Hana Whitfield",
    role: "Founder",
    rating: 5,
    quote: "Our product video felt like it was shot in a real studio with real models. Customers keep asking where we filmed it.",
    result: "Product page conversion up 2.4x",
    avatar: "avatar-hana-whitfield.png",
  },
  {
    name: "Julian Marsh",
    role: "Growth Lead",
    rating: 5,
    quote: "We send a brief on Monday and have a finished video by Thursday. That speed alone changed how often we can launch new ads.",
    result: "4 new ad creatives shipped per month",
    avatar: "avatar-julian-marsh.png",
  },
  {
    name: "Renee Castillo",
    role: "Independent Creator",
    rating: 5,
    quote: "I run my page solo and could never afford a videographer. Now every post looks like it has a full production team behind it.",
    result: "Follower growth tripled in 90 days",
    avatar: "avatar-renee-castillo.png",
  },
  {
    name: "Tobias Lindgren",
    role: "E-commerce Manager",
    rating: 4,
    quote: "Every revision request was handled quickly and without pushback. It's the easiest vendor relationship we have.",
    result: "Return rate dropped after clearer demo videos",
    avatar: "avatar-tobias-lindgren.png",
  },
];

module.exports = { STATS, PORTFOLIO, REVIEWS };
