'use client';

import React, { useState, useEffect } from 'react';
import { 
  Download, FileText, Presentation, Users, Building, Database, Store, UserCheck, DollarSign,
  ArrowRight, Menu, X, Phone, Mail, MapPin, Award, Target, TrendingUp, Shield, CheckCircle, Star,
  Globe, Zap, ChevronRight, Play, Sparkles, Layers, BarChart3, Cpu,ShieldCheck
} from 'lucide-react';
import { useRouter } from "next/navigation";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { APIURL } from '@/constants/api';

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const router = useRouter();
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRoleLogin = (role: string) => {
    console.log(`Selected role: ${role}`);
    router.push("/login");
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast Performance',
      description: 'Experience blazing-fast response times with our optimized architecture and intelligent caching.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description: 'Bank-level encryption and multi-layered security protocols protect your sensitive data.',
      color: 'from-green-400 to-blue-500'
    },
    {
      icon: Globe,
      title: 'Global Scalability',
      description: 'Built to scale seamlessly from startups to Fortune 500 companies across all continents.',
      color: 'from-purple-400 to-pink-500'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Active Users', icon: Users },
    { number: '99.9%', label: 'Uptime', icon: TrendingUp },
    { number: '50+', label: 'Countries', icon: Globe },
    { number: '24/7', label: 'Support', icon: Shield }
  ];

  return (     
    <div className="min-h-screen font-sans text-slate-900 bg-white antialiased">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrollY > 50 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-slate-200/20 border-b border-slate-200/50' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group">
            <div className="relative">
              <Image 
                src="https://www.tirangaaerospace.com/assets/images/logo/logo.png" 
                alt="Tiranga Aerospace Logo" 
                width={120} 
                height={120}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {['home', 'about', 'services', 'resources', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-lg ${
                  activeSection === section 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
                {activeSection === section && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-blue-50 rounded-lg -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
            <div className="ml-8 flex items-center space-x-3">
              <button
                onClick={() => scrollToSection('login')}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300"
              >
                Get Started
              </button>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-all duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white/95 backdrop-blur-xl shadow-xl border-b border-slate-200/50"
          >
            <div className="flex flex-col px-6 py-4">
              {['home', 'about', 'services', 'resources', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-slate-700 hover:text-blue-600 text-sm font-semibold py-3 text-left transition-colors rounded-lg hover:bg-slate-50 px-3"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('login')}
                className="mt-4 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg transition-all duration-300"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </nav>
{/* Hero Section */}
<section id="home" className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
  {/* Background Elements - Professional gradient mesh */}
  <div className="absolute inset-0">
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white to-gray-50"></div>
    <div className="absolute top-1/3 -left-20 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-30"></div>
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-100 rounded-full filter blur-3xl opacity-30"></div>
    <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
  </div>

  {/* Content Grid */}
  <div className="relative z-20 max-w-7xl mx-auto px-6 w-full h-full">
    <div className="h-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Text Content - Left aligned */}
      <div className="pt-24 pb-16 lg:py-24 text-left">
        {/* Trust Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-full mb-8 font-medium text-sm shadow-xs"
        >
          <ShieldCheck className="w-4 h-4 mr-2 text-blue-600" />
          Trusted by Fortune 500 Companies
        </motion.div>
        
        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900"
        >
          <span className="block">Enterprise Data</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Reimagined
          </span>
        </motion.h1>
        
        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}    
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-lg text-lg text-gray-600 leading-relaxed mb-10"
        >
          Transform your business operations with our secure, scalable data platform designed for modern enterprises.
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-start"
        >
          <button
            onClick={() => scrollToSection('login')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium shadow-sm hover:bg-blue-700 transition-all duration-300 flex items-center"
          >
            Request Demo
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium shadow-sm hover:border-blue-300 hover:text-blue-600 transition-all duration-300 flex items-center"
          >
            <Play className="w-4 h-4 mr-2" />
            Platform Overview
          </button>
        </motion.div>
      </div>

      {/* Visual Elements - Right side */}
      <div className="relative hidden lg:block h-full">
        {/* Abstract visualization */}
        <div className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 w-full max-w-xl">
          <div className="relative w-full aspect-square">
            {/* Data visualization graphic */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-gray-100 shadow-xs"></div>
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-100 rounded-xl shadow-md"></div>
            <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-indigo-100 rounded-xl shadow-md"></div>
            <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-white rounded-xl border border-gray-100 shadow-lg flex items-center justify-center">
              <Database className="w-12 h-12 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Trust indicators - Positioned at bottom right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="absolute bottom-8 right-0"
        >
          <p className="text-xs uppercase tracking-wider text-gray-400 mb-4 text-right">TRUSTED BY INDUSTRY LEADERS</p>
          <div className="flex justify-end gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-8 w-auto text-gray-300">
                <svg className="h-full" viewBox="0 0 120 40">
                  <rect width="120" height="40" fill="currentColor" opacity="0.2" />
                </svg>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </div>
</section>

      {/* About Section */}
      <section id="about" className="py-32 bg-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-6 font-medium text-sm"
            >
              <Target className="w-4 h-4 mr-2" />
              Why Choose Us
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-8 text-slate-900 leading-tight"
            >
              Built for the
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Future of Work</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl max-w-3xl mx-auto text-slate-600 leading-relaxed font-light"
            >
              We're not just another software company. We're your strategic partner in digital transformation, 
              engineering the next generation of workplace solutions.
            </motion.p>
          </div>
          
          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 border border-slate-100 hover:border-slate-200"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
                
                <div className={`relative w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors duration-300">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{feature.description}</p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors cursor-pointer">
                  Learn More 
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Mission, Vision, Values */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                desc: 'Democratize enterprise-grade tools for organizations of all sizes, making powerful technology accessible to everyone.',
                color: 'from-red-500 to-pink-500'
              },
              {
                icon: Award,
                title: 'Our Vision',
                desc: 'Create a world where every team has the tools and insights to make meaningful impact and drive innovation.',
                color: 'from-blue-500 to-purple-500'
              },
              {
                icon: TrendingUp,
                title: 'Our Values',
                desc: 'Innovation-first mindset, radical transparency, customer obsession, and sustainable growth for all stakeholders.',
                color: 'from-green-500 to-teal-500'
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group text-center p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100/50 hover:from-white hover:to-slate-50 transition-all duration-300 border border-slate-200/50 hover:border-slate-300/50 hover:shadow-xl hover:shadow-slate-200/20"
              >
                <div className={`w-14 h-14 mx-auto mb-6 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-4 text-slate-900">{item.title}</h4>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Divider */}
      <div className="relative h-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-white" style={{
          clipPath: 'polygon(0 100%, 100% 0, 100% 100%)'
        }}></div>
      </div>

      {/* Services */}
      <section id="services" className="py-32 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full mb-6 font-medium text-sm"
            >
              <Layers className="w-4 h-4 mr-2" />
              Our Solutions
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-bold mb-6 text-slate-900 leading-tight"
            >
              Tiranga IDMS
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-light text-blue-600 mb-8"
            >
              Internal Data Management System
            </motion.div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-6 text-slate-900"
            >
              Comprehensive <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Business Solutions</span>
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl max-w-3xl mx-auto text-slate-600 leading-relaxed font-light"
            >
              Streamline operations, boost productivity, and drive growth with our integrated platform designed for modern businesses.
            </motion.p>
          </div>
          
        
          
          {/* Download Cards */}
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* PDF */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative bg-gradient-to-br from-slate-50 to-white p-10 rounded-3xl shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 border border-slate-100 hover:border-slate-200"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl -translate-y-6 translate-x-6 -z-10 group-hover:scale-110 transition-transform duration-500"></div>
              
              <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <FileText className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-6 text-slate-900 text-center group-hover:text-blue-600 transition-colors duration-300">Company Profile</h3>
              <p className="text-slate-600 mb-8 leading-relaxed text-center">
                Comprehensive overview of our journey, innovative capabilities, client success stories, and the technology that powers our solutions.
              </p>
              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = APIURL +'/api/presentations/download/Tiranga-Aerospace-Accelerating-Indigenous-Innovation01.pdf';
                  link.download = 'Tiranga-Aerospace-Accelerating-Indigenous-Innovation01.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                <Download className="w-5 h-5 mr-3 group-hover:animate-bounce" /> 
                Download PDF
              </button>
            </motion.div>
            
            {/* PPT */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative bg-gradient-to-br from-slate-50 to-white p-10 rounded-3xl shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 border border-slate-100 hover:border-slate-200"
            >
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-orange-100 to-pink-100 rounded-3xl -translate-y-6 -translate-x-6 -z-10 group-hover:scale-110 transition-transform duration-500"></div>
              
              <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Presentation className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-6 text-slate-900 text-center group-hover:text-orange-600 transition-colors duration-300">Executive Presentation</h3>
              <p className="text-slate-600 mb-8 leading-relaxed text-center">
                Strategic overview showcasing our solutions, performance metrics, competitive advantages, and implementation roadmaps.
              </p>
              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = APIURL + '/api/presentations/download/FINAL Tiranga Aerospace Overview - PPT.pptx';
                  link.download = 'executive-presentation.pptx';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                <Download className="w-5 h-5 mr-3 group-hover:animate-bounce" /> 
                Download PPT
              </button>
            </motion.div>
          </div>
        </div>
      </section>

     {/* Role-based Dashboard */}
<div className="relative bg-white py-20 overflow-hidden">
  {/* Background Elements - More subtle for white background */}
  <div className="absolute inset-0">
    <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-100 rounded-full filter blur-3xl opacity-30"></div>
    <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-100 rounded-full filter blur-3xl opacity-30"></div>
    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-50 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-30"></div>
  </div>
  
  <div className="relative max-w-7xl mx-auto px-6">
    <div className="text-center mb-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-800 rounded-full mb-6 font-medium text-sm border border-gray-200"
      >
        <UserCheck className="w-4 h-4 mr-2" />
        Role-Based Access Control
      </motion.div>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
      >
        Select Your <span className="text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text">Professional Portal</span>
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-lg max-w-3xl mx-auto text-gray-600 leading-relaxed"
      >
        Role-specific interfaces designed to optimize your workflow efficiency and decision-making capabilities.
      </motion.p>
    </div>
    
    {/* Role Cards */}
    <div className="grid md:grid-cols-3 gap-6">
      {[
        { 
          icon: Users, 
          role: 'Admin', 
          desc: 'Full system oversight and configuration management',
          color: 'from-blue-600 to-indigo-500',
          features: ['User Management', 'System Configuration', 'Security Controls']
        },
        { 
          icon: UserCheck, 
          role: 'Employee', 
          desc: 'Personalized productivity dashboard and tools',
          color: 'from-blue-600 to-indigo-500',
          features: ['Task Management', 'Performance Metrics', 'Self-Service Tools']
        },
        { 
          icon: BarChart3, 
          role: 'Data Manager', 
          desc: 'Advanced analytics and business intelligence suite',
          color: 'from-blue-600 to-indigo-500',
          features: ['Data Visualization', 'Report Generation', 'Trend Analysis']
        },
        { 
          icon: Store, 
          role: 'Store Manager', 
          desc: 'Inventory control and operational management',
          color: 'from-blue-600 to-indigo-500',
          features: ['Supply Chain Tracking', 'Performance Dashboards', 'Process Optimization']
        },
        { 
          icon: UserCheck, 
          role: 'Human Resources', 
          desc: 'Talent management and organizational development',
          color: 'from-blue-600 to-indigo-500',
          features: ['Recruitment Pipeline', 'Employee Engagement', 'Training Modules']
        },
        { 
          icon: DollarSign, 
          role: 'Finance', 
          desc: 'Financial planning and fiscal oversight',
          color: 'from-blue-600 to-indigo-500',
          features: ['Budget Management', 'Financial Reporting', 'Expense Tracking']
        },
      ].map((role, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          viewport={{ once: true }}
          className="group relative bg-white p-6 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md"
        >
          <div className={`w-14 h-14 mx-auto mb-5 bg-gradient-to-br ${role.color} rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300`}>
            <role.icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-3 text-gray-900 text-center">{role.role}</h3>
          <p className="text-gray-600 mb-5 leading-relaxed text-center text-sm">{role.desc}</p>
          
          {/* Features */}
          <ul className="space-y-2.5 mb-6">
            {role.features.map((feature, idx) => (
              <li key={idx} className="flex items-start text-sm text-gray-700">
                <CheckCircle className="w-4 h-4 mt-0.5 mr-2 text-emerald-500 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          
          <button
            onClick={() => handleRoleLogin(role.role.toLowerCase().replace(' ', '-'))}
            className={`w-full px-5 py-2.5 bg-gradient-to-r ${role.color} text-white rounded-lg font-medium text-sm shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center group`}
          >
            Access {role.role.split(' ')[0]} Portal
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      ))}
    </div>
  </div>
</div>
      {/* Contact */}
      <section id="contact" className="py-32 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.03),transparent_50%),radial-gradient(circle_at_30%_70%,rgba(147,51,234,0.03),transparent_50%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-6 font-medium text-sm"
            >
              <Phone className="w-4 h-4 mr-2" />
              Get In Touch
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-8 text-slate-900 leading-tight"
            >
              Let's <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Connect</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl max-w-3xl mx-auto text-slate-600 leading-relaxed font-light"
            >
              Ready to transform your workplace? Our team is here to help you get started on your digital transformation journey.
            </motion.p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Phone */}
              <div className="group flex items-center p-6 bg-gradient-to-r from-slate-50 to-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-slate-200">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center rounded-xl mr-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-lg mb-1">Phone</div>
                  <div className="text-slate-600 text-lg">+91 80489 05416</div>
                </div>
              </div>
              
              {/* Email */}
              <div className="group flex items-center p-6 bg-gradient-to-r from-slate-50 to-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-slate-200">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center rounded-xl mr-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-lg mb-1">Email</div>
                  <div className="text-slate-600 text-lg">support@tirangaaerospace.com</div>
                </div>
              </div>
              
              {/* Address */}
              <div className="group flex items-start p-6 bg-gradient-to-r from-slate-50 to-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-slate-200">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center rounded-xl mr-6 shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-lg mb-2">Address</div>
                  <div className="text-slate-600 leading-relaxed text-lg">
                    1st Floor Hillside Meadows Layout,<br />
                    Adityanagar, Vidyaranyapura,<br />
                    Bengaluru - 560097
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Business Hours & Support */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-slate-50 to-white p-10 rounded-3xl shadow-lg border border-slate-100 h-full">
                <h3 className="text-3xl font-bold mb-8 text-slate-900 flex items-center">
                  <Award className="w-8 h-8 mr-3 text-blue-600" />
                  Business Hours
                </h3>
                <div className="space-y-6 mb-10">
                  <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                    <span className="font-semibold text-slate-900 text-lg">Monday - Saturday</span>
                    <span className="font-medium text-slate-600 text-lg">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                    <span className="font-semibold text-slate-900 text-lg">Sunday</span>
                    <span className="text-slate-500 font-medium text-lg">Closed</span>
                  </div>
                </div>
                <div className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-bold text-slate-900 text-xl">24/7 Emergency Support</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    Critical issues? Our dedicated emergency response team is always ready to assist you, ensuring minimal downtime and maximum productivity.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-slate-900 text-slate-300 py-16 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/5 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/5 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 space-y-12">
          {/* Footer Top */}
          <div className="grid md:grid-cols-4 gap-12">
            {/* Logo & About */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                  <Building className="h-6 w-6 text-white" />
                </div>
                <span className="font-bold text-2xl text-white">
                  Tiranga<span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">Aerospace</span>
                </span>
              </div>
              <p className="text-slate-400 mb-8 leading-relaxed text-lg max-w-lg">
                Empowering organizations worldwide with innovative work management solutions that drive productivity, foster collaboration, and accelerate growth in the digital age.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.tirangaaerospace.com" target="_blank" rel="noopener noreferrer" 
                   className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Globe className="w-6 h-6 text-white" />
                </a>
                <a href="mailto:support@tirangaaerospace.com" 
                   className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Mail className="w-6 h-6 text-white" />
                </a>
                <a href="tel:+918048905416" 
                   className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Phone className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>
            
            {/* Solutions */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">Solutions</h4>
              <ul className="space-y-4">
                {['Employee Management', 'Data Intelligence', 'Operations Hub', 'HR Excellence', 'Finance Control', 'Security & Compliance'].map((item, index) => (
                  <li key={index} className="group flex items-center hover:text-blue-400 transition-colors duration-200 cursor-pointer">
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-all duration-200 transform -translate-x-2 group-hover:translate-x-0" /> 
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Support */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-white">Support</h4>
              <ul className="space-y-4">
                {['Help Center', 'Documentation', 'API Reference', 'System Status', 'Training', 'Community'].map((item, index) => (
                  <li key={index} className="group flex items-center hover:text-purple-400 transition-colors duration-200 cursor-pointer">
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-all duration-200 transform -translate-x-2 group-hover:translate-x-0" /> 
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Footer Bottom */}
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-lg">© 2025 Tiranga Aerospace. All rights reserved.</p>
            <div className="flex space-x-8 mt-6 md:mt-0">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR Compliance'].map((item, index) => (
                <a key={index} href="#" className="text-slate-400 hover:text-white transition-colors duration-200 font-medium">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}