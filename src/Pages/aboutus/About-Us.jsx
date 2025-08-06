// src/Pages/aboutus/About-Us.jsx
import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const AboutUsPage = () => {
  const location = useLocation();

  const menuItems = [
    { path: "companyprofile", name: "Company Profile" },
    { path: "visionmission", name: "Vision & Mission" },
    { path: "values", name: "Core Values" },
    { path: "cmdprofile", name: "CMD's Profile" },
    { path: "boardofdirectors", name: "Board of Directors" },
    { path: "boardcommittees", name: "Board Committees" },
    { path: "keymanagement", name: "Key Management" },
    { path: "subsidiariesassociates", name: "Subsidiaries & Associates" },
    { path: "milestones", name: "Milestones" },
  ];

  return (
    <div className="min-h-screen bg-gray-50  mt-20">
      {/* Hero Section */}
      <section className="relative bg-blue-900 text-white py-20 ">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Galaxy PackTech
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Pioneering packaging solutions for a sustainable future
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-700">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-blue-700 font-medium">About Us</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar Navigation */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-blue-800 text-white px-6 py-4">
                  <h2 className="text-xl font-semibold">
                    About Galaxy PackTech
                  </h2>
                </div>
                <ul className="divide-y divide-gray-200">
                  {menuItems.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={`/about-us/${item.path}`}
                        className={`block px-6 py-3 hover:bg-blue-50 transition duration-150 ${
                          location.pathname === `/about-us/${item.path}`
                            ? "bg-blue-100 text-blue-800 font-bold border-l-4 border-blue-700"
                            : "text-gray-700 hover:text-blue-800"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Contact */}
              <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Quick Contact
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">Address:</span> Galaxy PackTech
                  Headquarters, Industrial Zone
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">Phone:</span> +1 (123) 456-7890
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Email:</span>{" "}
                  info@galaxypacktech.com
                </p>
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:w-3/4">
              <div className="bg-white rounded-lg shadow-md overflow-hidden p-6 md:p-8">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
