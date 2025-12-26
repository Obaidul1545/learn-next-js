'use client';
import {
  BarChart,
  Bell,
  Home,
  Menu,
  Package,
  Search,
  Settings,
  Users,
  X,
} from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div>
      <div className="min-h-screen ">
        {/* Top Nav */}
        <Link href={'/'} className="font-semibold p-5">
          🐟 Dev story
        </Link>
        <nav className=" shadow px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-xl font-bold">Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border rounded-lg"
              />
            </div>
            <button className="relative p-2">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </nav>

        <div className="flex">
          {/* Sidebar */}
          {sidebarOpen && (
            <aside className="w-64  h-[calc(100vh-64px)] border-r">
              <div className="p-4">
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-700 mb-4">
                    Main
                  </h2>
                  <nav className="space-y-2">
                    <Link
                      href={'/'}
                      className="flex items-center gap-3 p-2 bg-teal-50 text-teal-600 rounded-lg"
                    >
                      <Home size={18} /> Dashboard
                    </Link>
                    <Link
                      href={'/dashboard/add-story'}
                      className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                    >
                      <Users size={18} /> Add Story
                    </Link>
                    <Link
                      href={'/dashboard/my-profile'}
                      className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                    >
                      <Users size={18} /> My Profile
                    </Link>
                    <a
                      href="#"
                      className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                    >
                      <Package size={18} /> Products
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                    >
                      <BarChart size={18} /> Analytics
                    </a>
                  </nav>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-gray-700 mb-4">
                    Settings
                  </h2>
                  <a
                    href="#"
                    className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                  >
                    <Settings size={18} /> Settings
                  </a>
                </div>
              </div>
            </aside>
          )}

          {/* Main Content */}
          <div className="flex-1">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
