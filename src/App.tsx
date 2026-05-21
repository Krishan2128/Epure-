/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Leaf, Droplet, Sparkles, ShieldCheck, CheckCircle2, Instagram, Facebook, Twitter, Mail, ArrowRight, Package, Info, Recycle, Heart, Phone } from 'lucide-react';

// --- DATA ---
const INGREDIENTS = [
  { name: 'Coconut Extract', desc: 'Deep nourishment and hydration', image: 'https://www.shutterstock.com/image-photo/composition-bowl-shredded-coconut-shells-260nw-2730332839.jpg', icon: '🥥' },
  { name: 'Shikakai', desc: 'Adds natural shine and softness', image: 'https://thumbs.dreamstime.com/b/acacia-concinna-soap-bobs-dried-shikakai-isolated-white-background-dried-shikakai-acacia-concinna-soap-pods-isolated-415212521.jpg', icon: '🍂' },
  { name: 'Neem', desc: 'Helps purify scalp & supports healthy hair growth', image: 'https://nurserynisarga.in/wp-content/uploads/2019/09/Neem.jpg.webp', icon: '🌿' },
  { name: 'Aloe Vera', desc: 'Hydrates and soothes the scalp, promotes healthy hair', image: 'https://www.herbaldynamicsbeauty.com/cdn/shop/articles/herbal-dynamics-beauty-aloe-acne_2000x.jpg?v=1593475044', icon: '🌱' },
  { name: 'Soapnut (Reetha)', desc: 'Natural cleanser that gently removes dirt & excess oil', image: 'https://rukminim2.flixcart.com/image/480/640/ke1pnrk0/hair-treatment/h/h/n/990-valuelife-raw-soap-nuts-990g-soapnut-value-life-original-imafutzzhrzfnhzf.jpeg?q=90', icon: '🌰' },
  { name: 'Hibiscus Leaves', desc: 'Nourishes hair, reduces hair fall & promotes shine', image: 'https://images.pexels.com/photos/36320472/pexels-photo-36320472.jpeg?cs=srgb&dl=pexels-sayeedxchowdhury-36320472.jpg&fm=jpg', icon: '🌺' },
];

const BENEFITS = [
  { title: 'Long Hair Growth', icon: Sparkles },
  { title: 'Shiny Hair', icon: Sparkles },
  { title: 'Hair Volume', icon: Droplet },
  { title: 'Strong Roots', icon: ShieldCheck },
  { title: 'Dandruff Control', icon: ShieldCheck },
  { title: 'Smooth Hair Texture', icon: Droplet },
  { title: 'Healthy Scalp', icon: CheckCircle2 },
  { title: 'Natural Nourishment', icon: Leaf },
];

const TEAM = [
  { name: 'Harnam Singh', role: 'Leader' },
  { name: 'Krishan Singh', role: 'Member' },
  { name: 'Lovepreet Singh', role: 'Member' },
  { name: 'Rajveer Singh', role: 'Member' },
  { name: 'Jashanpreet Singh', role: 'Member' },
  { name: 'Daljeet Singh', role: 'Member' },
];

// --- COMPONENTS ---

function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-brand-green/40 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] bg-brand-accent/15 blur-[120px] rounded-full" />
      {/* Floating particles background */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-brand-accent/30"
          style={{
            width: Math.random() * 6 + 2,
            height: Math.random() * 6 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-card border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-1 font-serif text-2xl font-bold text-white tracking-wide lowercase">
          <span className="relative flex items-center text-brand-accent">
            é
            <motion.div 
              className="absolute -top-1 -right-2 text-brand-accent"
              animate={{ rotate: [-5, 15, -5] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              <Leaf className="w-3 h-3 fill-brand-accent" />
            </motion.div>
          </span>
          <span className="ml-[2px]">pure</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-brand-light/80">
          <a href="#ingredients" className="hover:text-brand-accent transition-colors">Ingredients</a>
          <a href="#benefits" className="hover:text-brand-accent transition-colors">Benefits</a>
          <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      <motion.div style={{ y }} className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        {/* Text Content */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-brand-accent text-sm font-medium mb-6 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>No Parabens • No Sulphates</span>
            </div>
            <h1 className="font-serif text-6xl md:text-8xl font-bold leading-tight text-white mb-2 lowercase tracking-tighter">
              <span className="text-brand-accent text-glow">é</span>pure
            </h1>
            <h2 className="font-serif text-2xl md:text-4xl text-brand-accent/90 mb-6 uppercase tracking-widest font-light">
              Herbal Shampoo
            </h2>
            <p className="text-xl text-brand-light/80 max-w-md font-sans italic opacity-90">
              Pure care from nature.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button className="glass-card hover:bg-white/10 px-8 py-4 rounded-full font-semibold text-white transition-all">
              Explore Ingredients
            </button>
          </motion.div>
        </div>

        {/* Product Showcase */}
        <div className="relative h-[600px] flex items-center justify-center">
          {/* Animated Shine/Light */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent/0 via-brand-accent/20 to-brand-accent/0 rounded-full blur-[80px] animate-pulse" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative z-20"
          >
            {/* 
              Using the Google Drive link provided. We are using the thumbnail endpoint to ensure it embeds correctly.
              If it still doesn't load, make sure the link is set to "Anyone with the link can view".
            */}
            <motion.img 
              src="https://drive.google.com/thumbnail?id=1k1bLk_OjEdx09wHJufXwrWB_M1WNiGax&sz=w1000" 
              alt="épure Herbal Shampoo" 
              className="h-[500px] w-auto object-contain rounded-xl shadow-[0_0_40px_rgba(74,222,128,0.15)] shadow-brand-accent/20"
              style={{ objectPosition: 'center' }}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            />
            
            {/* Floating Bubbles near bottle */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`bubble-${i}`}
                className="absolute rounded-full border border-white/30 bg-white/10 backdrop-blur-sm"
                style={{
                  width: 15 + Math.random() * 25,
                  height: 15 + Math.random() * 25,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -120],
                  x: [0, Math.random() * 40 - 20],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5 + Math.random() * 3,
                  ease: "linear",
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function Features() {
  const features = [
    { title: 'Chemical Free', icon: ShieldCheck },
    { title: 'Organic Formula', icon: Leaf },
    { title: 'Sulphate Free', icon: Droplet },
    { title: 'Paraben Free', icon: CheckCircle2 },
    { title: 'Herbal Hair Care', icon: Sparkles },
  ];

  return (
    <section className="py-16 relative z-10 bg-brand-deep/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-accent/20 transition-all duration-300">
                <f.icon className="w-7 h-7 text-brand-accent" />
              </div>
              <span className="font-medium text-sm text-brand-light/90 tracking-wide text-center">{f.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ingredients() {
  return (
    <section id="ingredients" className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold mb-6"
          >
            Pure <span className="text-brand-accent">Elements</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-light/70 max-w-2xl mx-auto text-lg"
          >
            Our powerful organic blend features nature's finest ingredients, specially selected for their proven benefits to hair health.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {INGREDIENTS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center text-center glass-card-hover"
            >
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: Math.random() * 2 }}
                className="w-28 h-28 mb-6 relative group"
              >
                <div className="absolute inset-0 bg-brand-accent/30 blur-2xl rounded-full group-hover:bg-brand-accent/50 transition-colors duration-500" />
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full border-[3px] border-brand-accent/50 shadow-[0_0_30px_rgba(74,222,128,0.4)] relative z-10 brightness-110 contrast-105 hover:brightness-125 transition-all duration-300"
                  />
                ) : (
                  <div className="w-full h-full rounded-full border-[3px] border-brand-accent/40 bg-brand-deep/70 shadow-[0_0_30px_rgba(74,222,128,0.4)] flex items-center justify-center text-4xl relative z-10 transition-all duration-300">
                    {item.icon}
                  </div>
                )}
              </motion.div>
              <h3 className="font-bold text-lg mb-2 text-white">{item.name}</h3>
              <p className="text-sm text-brand-light/60 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="benefits" className="py-32 relative z-10 bg-brand-deep/30 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/3 text-center lg:text-left">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight"
            >
              Transform Your <span className="text-brand-accent text-glow">Hair</span> Naturally
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-brand-light/70 mb-8 text-lg"
            >
              Experience the difference of truly botanical hair care. Formulated to target the root causes of hair issues.
            </motion.p>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {BENEFITS.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="glass-card p-5 rounded-xl flex items-center gap-4 glass-card-hover group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-accent/0 to-brand-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="p-3 bg-brand-green border border-brand-accent/20 rounded-lg text-brand-light group-hover:bg-brand-accent group-hover:text-brand-dark transition-colors z-10">
                  <b.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-white/90 z-10">{b.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductInfo() {
  return (
    <section id="product" className="py-32 relative z-10 bg-brand-dark/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold mb-6"
          >
            Product <span className="text-brand-accent text-glow">Information</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-light/70 text-lg max-w-2xl mx-auto"
          >
            Discover the perfect formulation parameters that make épure gentle on your hair, and kind to nature.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Size */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 rounded-[2rem] flex flex-col items-center justify-center text-center glass-card-hover"
          >
            <Package className="w-8 h-8 text-brand-accent mb-4" />
            <h3 className="font-serif text-xl font-bold text-white mb-2">Size</h3>
            <p className="text-4xl font-light text-brand-accent glow-text">100 ml</p>
          </motion.div>

          {/* Usage */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 rounded-[2rem] flex flex-col items-center justify-center text-center glass-card-hover md:col-span-1 lg:col-span-3"
          >
            <Info className="w-8 h-8 text-brand-accent mb-4" />
            <h3 className="font-serif text-xl font-bold text-white mb-2">How to Use</h3>
            <p className="text-brand-light/80 leading-relaxed text-lg max-w-2xl">
              Apply to wet hair, massage gently into scalp and hair. Rinse thoroughly. For external use only. Use regularly for stronger, naturally beautiful hair.
            </p>
          </motion.div>
        </div>

        {/* Certifications and Key Points */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl glass-card flex flex-col justify-center items-center gap-3 text-center border-t-2 border-t-brand-accent/30"
          >
            <Leaf className="w-6 h-6 text-brand-accent" />
            <span className="font-medium text-sm text-brand-light/90 uppercase tracking-widest">Herbal Inspired</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl glass-card flex flex-col justify-center items-center gap-3 text-center border-t-2 border-t-brand-accent/30"
          >
            <Droplet className="w-6 h-6 text-brand-accent" />
            <span className="font-medium text-sm text-brand-light/90 uppercase tracking-widest">No Parabens</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="p-6 rounded-2xl glass-card flex flex-col justify-center items-center gap-3 text-center border-t-2 border-t-brand-accent/30"
          >
            <Heart className="w-6 h-6 text-brand-accent" />
            <span className="font-medium text-sm text-brand-light/90 uppercase tracking-widest">Cruelty Free</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="p-6 rounded-2xl glass-card flex flex-col justify-center items-center gap-3 text-center border-t-2 border-t-brand-accent/30"
          >
            <Recycle className="w-6 h-6 text-brand-accent" />
            <span className="font-medium text-sm text-brand-light/90 uppercase tracking-widest">Recyclable</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AboutAndTeam() {
  return (
    <section id="about" className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Brand Story */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mb-32 glass-card p-12 rounded-[2rem] border border-brand-accent/20 relative"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="bg-brand-accent p-4 rounded-full text-brand-dark shadow-[0_0_30px_rgba(74,222,128,0.3)]">
              <Leaf className="w-8 h-8" />
            </div>
          </div>
          <h2 className="font-serif text-3xl font-bold mb-6 mt-4">Our Story</h2>
          <p className="text-xl md:text-2xl leading-relaxed text-brand-light/90 font-serif italic font-light">
            “épure believes in natural hair care powered by herbal ingredients and clean organic formulas. Our mission is to provide healthy, chemical-free hair solutions inspired by ancient herbal traditions.”
          </p>
        </motion.div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-4">Meet <span className="text-brand-accent text-glow">Blaster Boys</span></h2>
          <p className="text-brand-light/60">The passionate team behind E Pure</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {TEAM.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-6 rounded-2xl glass-card-hover flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-brand-green mb-4 flex items-center justify-center border border-white/10 overflow-hidden relative shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent/20 to-transparent" />
                <span className="text-2xl font-serif italic font-bold text-black">{member.name.charAt(0)}</span>
              </div>
              <h3 className="font-bold text-white mb-1 tracking-wide">{member.name}</h3>
              {member.role === 'Leader' ? (
                <span className="text-xs text-brand-accent uppercase tracking-widest font-semibold opacity-80">{member.role}</span>
              ) : (
                <span className="text-xs text-brand-light/50 font-medium">{member.role}</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-brand-accent/20 bg-brand-dark pt-16 pb-8 overflow-hidden z-10">
      {/* Glowing Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-80" />
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-1 font-serif text-3xl font-bold text-white tracking-wide mb-8 lowercase">
          <span className="text-brand-accent text-glow relative">
            é
            <Leaf className="w-4 h-4 fill-brand-accent absolute -top-1 -right-2 transform rotate-[15deg]" />
          </span> 
          <span className="ml-[2px]">pure</span>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-8 mt-2">
          <div className="flex items-center gap-2 text-brand-light/80 text-sm bg-brand-light/5 px-4 py-2 rounded-full border border-brand-accent/20 hover:border-brand-accent/50 transition-colors">
            <Phone className="w-4 h-4 text-brand-accent" />
            <span>Customer Care: <a href="tel:7710354262" className="font-semibold text-brand-light hover:text-brand-accent transition-colors">7710354262</a></span>
          </div>
          <div className="flex items-center gap-2 text-brand-light/80 text-sm bg-brand-light/5 px-4 py-2 rounded-full border border-brand-accent/20 hover:border-brand-accent/50 transition-colors">
            <Mail className="w-4 h-4 text-brand-accent" />
            <span>Email: <a href="mailto:epureherbal@gmail.com" className="font-semibold text-brand-light hover:text-brand-accent transition-colors">epureherbal@gmail.com</a></span>
          </div>
        </div>
        
        <div className="flex justify-center gap-6 mb-12">
          <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark hover:scale-110 transition-all">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark hover:scale-110 transition-all">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark hover:scale-110 transition-all">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="mailto:epureherbal@gmail.com" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark hover:scale-110 transition-all">
            <Mail className="w-5 h-5" />
          </a>
        </div>
        
        <div className="text-brand-light/50 text-sm">
          <p>© {new Date().getFullYear()} épure Herbal Shampoo.</p>
          <p className="mt-2 text-brand-light/40 text-xs tracking-wider">
            Powered by <span className="font-medium text-brand-light/70 uppercase">Blaster Boys</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="relative bg-brand-dark min-h-screen text-brand-light selection:bg-brand-accent selection:text-brand-dark font-sans">
      <BackgroundEffects />
      <Navbar />
      <Hero />
      <Features />
      <Ingredients />
      <Benefits />
      <ProductInfo />
      <AboutAndTeam />
      <Footer />
    </main>
  );
}
