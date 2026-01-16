// app/components/ComingSoon.jsx
"use client";

import { useState,useEffect } from 'react';

 function ComingSoon() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the email to your backend
    console.log('Email submitted:', email);
    setIsSubmitted(true);
    setEmail('');
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F3F0] via-white to-[#F0EDE8] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#E8E3D7] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D8D1C0] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-px bg-gray-800"></div>
        <div className="absolute top-1/4 left-0 w-full h-px bg-gray-800"></div>
        <div className="absolute top-1/2 left-0 w-full h-px bg-gray-800"></div>
        <div className="absolute top-3/4 left-0 w-full h-px bg-gray-800"></div>
        <div className="absolute left-0 top-0 h-full w-px bg-gray-800"></div>
        <div className="absolute left-1/4 top-0 h-full w-px bg-gray-800"></div>
        <div className="absolute left-1/2 top-0 h-full w-px bg-gray-800"></div>
        <div className="absolute left-3/4 top-0 h-full w-px bg-gray-800"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 min-h-screen flex flex-col justify-center">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm border border-gray-100">
              <div className="w-3 h-3 bg-[#D4A574] rounded-full"></div>
              <span className="text-sm font-medium text-gray-700 tracking-wider">
                LAUNCHING SOON
              </span>
              <div className="w-3 h-3 bg-[#8A9A8B] rounded-full"></div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 tracking-tight">
            Visual 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A574] to-[#8A9A8B] mx-3">
              Elegance
            </span>
            Awaits
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Curating breathtaking interior spaces through the lens of innovative design
            <span className="block text-lg text-gray-500 mt-3">
              Where every image tells a story of timeless beauty and modern sophistication
            </span>
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto my-12">
          {/* Left Column - Visual Preview */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-[#F8F5F0] to-[#E8E3D7] rounded-2xl p-8 shadow-xl border border-gray-100">
              <div className="grid grid-cols-2 gap-4 h-full">
                {/* Mockup Image Frames */}
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-3 shadow-md border border-gray-100">
                    <div className="aspect-square bg-gradient-to-tr from-[#D4A574] to-[#F0E6D8] rounded-lg"></div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-md border border-gray-100">
                    <div className="aspect-square bg-gradient-to-br from-[#8A9A8B] to-[#D1D9CE] rounded-lg"></div>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-white rounded-xl p-3 shadow-md border border-gray-100">
                    <div className="aspect-square bg-gradient-to-bl from-[#B8A28B] to-[#E8E3D7] rounded-lg"></div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-md border border-gray-100">
                    <div className="aspect-square bg-gradient-to-tl from-[#5C6B73] to-[#A3B5C5] rounded-lg"></div>
                  </div>
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#D4A574] to-[#8A9A8B] flex items-center justify-center">
                    <span className="text-white text-lg">✨</span>
                  </div>
                  <span className="font-semibold text-gray-800">Premium</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Signup Form */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-gray-100">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
              Be the First to Experience
            </h2>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Join our exclusive waitlist for early access to our curated collection of 
              premium interior design photography. Get notified on launch day and receive 
              special benefits.
            </p>

            {isSubmitted ? (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 text-center border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✓</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Thank You!
                </h3>
                <p className="text-gray-600">
                  You're on the list. We'll notify you as soon as we launch.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#D4A574] focus:ring-2 focus:ring-[#D4A574]/20 focus:outline-none transition-all duration-200 bg-white"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Interest
                  </label>
                  <select
                    id="interest"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#D4A574] focus:ring-2 focus:ring-[#D4A574]/20 focus:outline-none transition-all duration-200 bg-white"
                    defaultValue=""
                  >
                    <option value="">Select your interest</option>
                    <option value="residential">Residential Interior Design</option>
                    <option value="commercial">Commercial Spaces</option>
                    <option value="architecture">Architectural Photography</option>
                    <option value="decor">Home Decor Inspiration</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#D4A574] to-[#8A9A8B] text-white font-semibold py-3 px-6 rounded-xl hover:opacity-90 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Join Waitlist
                </button>
              </form>
            )}

            <div className="mt-8 pt-8 border-t border-gray-100">
              <p className="text-sm text-gray-500 text-center">
                <span className="inline-flex items-center">
                  <span className="w-2 h-2 bg-[#D4A574] rounded-full mr-2 animate-pulse"></span>
                  Launching in 
                  <span className="font-semibold text-gray-700 mx-1">14 days</span>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-2xl font-serif font-bold text-gray-900 text-center mb-8">
            What to Expect
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🏠', title: 'Curated Collections', desc: 'Carefully selected interior design themes' },
              { icon: '📐', title: 'Design Specifications', desc: 'Detailed measurements and layout plans' },
              { icon: '🎨', title: 'Color Palettes', desc: 'Complete color schemes for each design' }
            ].map((feature, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-200">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-200/50 text-center">
          <p className="text-gray-500 text-sm">
            Crafting visual narratives for inspired living spaces • Launching soon
          </p>
        </div>
      </div>
    </div>
  );
}


// app/components/ComingSoonMinimal.jsx

// app/components/ComingSoonLogoHeading.jsx
// "use client";

// import { useState } from 'react';

export default function ComingSoonMinimal() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Logo as Main Heading */}
      <main className="min-h-screen flex flex-col justify-center items-center px-6 py-12">
        <div className="max-w-2xl mx-auto text-center">
          {/* Logo with Coming Soon Integrated */}
          <div className="mb-12">
            <div className="flex flex-col items-center mb-8">
              <div className=" flex items-center justify-center ">
                <span className="text-4xl noto-serif-display-bold text-[#8C6C55]">Zuhouz</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
                <span className="block">
                {/* <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4A574] to-[#8A9A8B] mt-2 text-3xl md:text-4xl font-light"> */}
                  Coming Soon
                </span>
              </h1>
            </div>

            <p className="text-lg text-gray-600 max-w-lg mx-auto mb-10">
              An exclusive gallery of premium interior design photography
              and architectural excellence, launching Winter 2026.
            </p>
          </div>

          {/* Launch Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#f0ece9] rounded-full mb-10">
            <div className="w-2 h-2 bg-[#D4A574] rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">
              LAUNCHING IN 30 DAYS
            </span>
            <div className="w-2 h-2 bg-[#8A9A8B] rounded-full animate-pulse"></div>
          </div>

          {/* Email Form */}
          <div className="max-w-md mx-auto mb-16">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for early access"
                className="w-full px-6 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4A574] focus:ring-2 focus:ring-[#D4A574]/20 text-center bg-gray-50/50"
              />
              <button
                type="submit"
                className="w-full bg-[#8c6c55] text-white font-semibold py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl"
              >
                Get Early Access
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-4">
              Join thousands of interior designers, architects, and enthusiasts
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { number: '100+', label: 'Designs' },
              { number: '4K', label: 'Resolution' },
              { number: '50+', label: 'Designers' },
              { number: '24/7', label: 'Access' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 bg-gray-50/50 rounded-lg">
                <div className="text-xl font-bold text-gray-900">{stat.number}</div>
                <div className="text-xs text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 pt-8">
            <p className="text-sm text-gray-500">
              © 2026 DesignFrame • Premium Interior Design Gallery
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

// app/components/ComingSoonDark.jsx

 function ComingSoonDark() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">COMING SOON</span>
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">
              <span className="text-amber-100">Interior</span>
              <span className="block text-amber-500">Visions</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover the world's most extraordinary interior spaces through stunning photography and detailed design breakdowns.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: '📸', title: 'High-Res Gallery', desc: '4K+ resolution interior photography' },
              { icon: '📋', title: 'Design Details', desc: 'Complete specifications and materials' },
              { icon: '🎯', title: 'Curated Collections', desc: 'Themed galleries by style and space' }
            ].map((item, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-amber-500/30 transition-colors">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Email Section */}
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-serif font-semibold mb-3">
                Get Exclusive Early Access
              </h3>
              <p className="text-gray-400">
                Be among the first to explore our collection. We'll send you a private invite.
              </p>
            </div>

            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-600 to-amber-800 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative bg-gray-900 rounded-xl p-8">
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white placeholder-gray-500"
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Join Waitlist
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// app/components/ComingSoonGrid.jsx

 function ComingSoonGrid() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Grid Background */}
      <div className="fixed inset-0 grid grid-cols-6 gap-4 p-4 opacity-5">
        {Array.from({ length: 36 }).map((_, i) => (
          <div key={i} className="border border-gray-300 rounded"></div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-px bg-gray-300"></div>
            <span className="px-4 text-sm font-medium text-gray-600 tracking-widest">
              LAUNCHING SOON
            </span>
            <div className="w-12 h-px bg-gray-300"></div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6">
            Frame & Space
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A visual archive of interior design excellence, captured in perfect frames.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-12 gap-8 mb-16">
          {/* Left Column */}
          <div className="md:col-span-8 space-y-8">
            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { color: 'bg-gradient-to-br from-blue-50 to-cyan-50', label: 'Modern' },
                { color: 'bg-gradient-to-br from-amber-50 to-orange-50', label: 'Minimal' },
                { color: 'bg-gradient-to-br from-emerald-50 to-green-50', label: 'Scandinavian' },
                { color: 'bg-gradient-to-br from-purple-50 to-pink-50', label: 'Bohemian' }
              ].map((style, index) => (
                <div key={index} className={`${style.color} rounded-xl p-6 aspect-square flex items-end`}>
                  <span className="font-semibold text-gray-800">{style.label}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Designs</div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-gray-900">4K</div>
                <div className="text-sm text-gray-600">Resolution</div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-gray-900">100+</div>
                <div className="text-sm text-gray-600">Designers</div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-8">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Join the Waitlist
              </h3>
              
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400"
                    placeholder="Enter your email"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notify me for
                  </label>
                  <div className="space-y-2">
                    {['Residential Designs', 'Commercial Spaces', 'Color Palettes', 'All Updates'].map((option, index) => (
                      <label key={index} className="flex items-center space-x-3">
                        <input type="checkbox" className="rounded text-gray-600" />
                        <span className="text-sm text-gray-700">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white font-semibold py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Get Early Access
                </button>
              </form>
              
              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  <span className="font-medium text-gray-700">Early birds</span> will receive special pricing and exclusive content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// app/components/ComingSoonElegant.jsx
 function ComingSoonElegant() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF8F5] to-[#F5F1EB]">
      <div className="container mx-auto px-6 py-24">
        {/* Logo */}
        <div className="text-center mb-16">
          <div className="text-4xl font-serif font-bold text-gray-900 tracking-tight mb-4">
            Design Archives
          </div>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto"></div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Quote */}
          <div className="text-center mb-20">
            <div className="text-6xl md:text-8xl font-serif font-light text-gray-900 leading-none mb-8">
              "Every space
              <span className="block text-[#8B7355]">has a story</span>
              <span className="block text-4xl md:text-5xl mt-8">we capture it."</span>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Architectural Photography',
                desc: 'Professional shots highlighting design details',
                icon: '🏛️'
              },
              {
                title: 'Design Analysis',
                desc: 'Breakdown of materials, colors, and layouts',
                icon: '📐'
              },
              {
                title: 'Virtual Tours',
                desc: '360° immersive experiences of featured spaces',
                icon: '🔄'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                  {feature.icon}
                </div>
                <h4 className="font-serif text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Email Form */}
          <div className="max-w-md mx-auto">
            <div className="relative mb-4">
              <div className="absolute inset-0 bg-gradient-to-r from-[#8B7355] to-[#A8947A] rounded-lg blur opacity-20"></div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your professional email"
                className="relative w-full px-6 py-4 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#8B7355] text-center font-serif placeholder-gray-400"
              />
            </div>
            
            <div className="text-center">
              <button className="px-12 py-3 bg-gradient-to-r from-[#8B7355] to-[#A8947A] text-white font-serif font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Request Invitation
              </button>
              <p className="text-sm text-gray-500 mt-4">
                For interior designers, architects, and design enthusiasts
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-20 text-center">
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
              <span>Established 2024</span>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
              <span>New York • London • Tokyo</span>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
              <span>Launching Q1 2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// app/components/ComingSoonInteractive.jsx

 function ComingSoonInteractive() {
  const [email, setEmail] = useState('');
  const [activePreview, setActivePreview] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 6,
    minutes: 32,
    seconds: 45
  });

  const previews = [
    { label: 'Living Room', color: 'from-blue-100 to-cyan-50' },
    { label: 'Kitchen', color: 'from-amber-100 to-orange-50' },
    { label: 'Bedroom', color: 'from-emerald-100 to-green-50' },
    { label: 'Office', color: 'from-purple-100 to-pink-50' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    const previewTimer = setInterval(() => {
      setActivePreview(prev => (prev + 1) % previews.length);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(previewTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
        <div className='w-full h-[64px] max-sm:h-[60px]'>   </div>
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-r from-blue-50 to-transparent rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-l from-amber-50 to-transparent rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Design<span className="text-blue-600">Gallery</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Interactive preview of our upcoming interior design image platform
            </p>
          </div>

          {/* Interactive Preview */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Preview Area */}
            <div className="relative">
              <div className={`aspect-square bg-gradient-to-br ${previews[activePreview].color} rounded-2xl transition-all duration-500`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4 opacity-20">🏠</div>
                    <div className="text-2xl font-semibold text-gray-700">
                      {previews[activePreview].label}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Preview Navigation */}
              <div className="flex justify-center space-x-2 mt-6">
                {previews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePreview(index)}
                    className={`w-3 h-3 rounded-full transition-all ${index === activePreview ? 'bg-blue-600 w-8' : 'bg-gray-300'}`}
                  />
                ))}
              </div>
            </div>

            {/* Info Panel */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What's Inside?
              </h2>
              
              <ul className="space-y-4 mb-8">
                {[
                  '4K+ resolution interior photos',
                  'Designer interviews & insights',
                  'Room measurements & floor plans',
                  'Material & color specifications',
                  'Before/after transformations'
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 text-sm">✓</span>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Timer */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-sm font-medium text-gray-500 mb-3">LAUNCHING IN</h3>
                <div className="flex space-x-4">
                  {Object.entries(timeLeft).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{value.toString().padStart(2, '0')}</div>
                      <div className="text-xs text-gray-500 uppercase">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Email Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
                Get Notified on Launch Day
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Early subscribers get exclusive access and special discounts
              </p>
              
              <form onSubmit={(e) => e.preventDefault()} className="flex gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-8 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export { ComingSoon, ComingSoonMinimal, ComingSoonDark, ComingSoonGrid, ComingSoonElegant, ComingSoonInteractive };