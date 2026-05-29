"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen grid-bg bg-[#f8fafc] dark:bg-[#030712]">
      
      {/* Sleek Sidebar Navigation */}
      <Sidebar />

      {/* Primary Content Container */}
      <div className="flex flex-col min-h-screen lg:pl-64">
        
        {/* Floating Futuristic Header */}
        <Header />

        {/* Dynamic Page Views */}
        <main className="flex-1 p-6 lg:p-8 animate-fade-in">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}
