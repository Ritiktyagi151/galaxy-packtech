import React, { useState, useEffect } from "react";
import { ChevronDown, Search, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const navItems = [
  { name: "HOME", href: "/" },
  {
    name: "ABOUT US",
    href: "/about-us",
    submenu: [
      { name: "COMPANY PROFILE", href: "/about-us/companyprofile" },
      { name: "VISION & MISSION", href: "/about-us/visionmission" },
      { name: "VALUES", href: "/about-us/values" },
      { name: "CMD's PROFILE", href: "/about-us/cmdprofile" },
      { name: "BOARD OF DIRECTORS", href: "/about-us/boardofdirectors" },
      { name: "BOARD COMMITTEES", href: "/about-us/boardcommittees" },
      { name: "KEY MANAGEMENT", href: "/about-us/keymanagement" },
      {
        name: "SUBSIDIARIES & ASSOCIATES",
        href: "/about-us/subsidiariesassociates",
      },
      { name: "MILESTONES", href: "/about-us/milestones" },
    ],
  },
  {
    name: "PRODUCTS",
    href: "/products",
    submenu: [
      { type: "heading", label: "POUCHES MAKING MACHINE" },
      { name: "SEARCH BY SHAPE", href: "/products/search-by-shape" },
      { name: "SEARCH BY MODEL", href: "/products/search-by-model" },
      { name: "SEARCH BY TYPE", href: "/products/search-by-type" },
      { type: "heading", label: "OUR MACHINES" },
      { name: "GSC 20 HSI", href: "/products/gsc-20-hsi" },
      { name: "GSC 14 PLUS 300", href: "/products/gsc-14-plus-300" },
      { name: "GS 24 TSG", href: "/products/gs-24-tsg" },
      { name: "GS 24 PLUS 200", href: "/products/gs-24-plus-200" },
      { name: "GT 24 PLUS 200", href: "/products/gt-24-plus-200" },
      { name: "GS 20 PLUS", href: "/products/gs-20-plus" },
      { name: "GSC 20 PLUS COMBI", href: "/products/gsc-20-plus-combi" },
    ],
  },
  {
    name: "INDUSTRIES",
    href: "/industries",
    submenu: [
      { name: "INDUSTRY 1", href: "/industries/industry-1" },
      { name: "INDUSTRY 2", href: "/industries/industry-2" },
    ],
  },
  {
    name: "SUSTAINABILITY",
    href: "/sustainability",
    submenu: [
      { name: "SUSTAINABILITY PRACTICES", href: "/sustainability/practices" },
      { name: "SOCIAL SUSTAINABILTY", href: "/sustainability/social" },
      {
        name: "ENVIRONMENTAL SUSTAINABILITY",
        href: "/sustainability/environmental",
      },
    ],
  },
  {
    name: "HALL OF FAME",
    href: "/hall-of-fame",
    submenu: [
      { name: "AWARDS", href: "/hall-of-fame/awards" },
      { name: "RECOGNITION/ACCREDITAION", href: "/hall-of-fame/recognition" },
    ],
  },
  {
    name: "MEDIA CENTRE",
    href: "/media",
    submenu: [
      { name: "PRESS COVERAGE", href: "/media/press-coverage" },
      { name: "PRESS RELEASE", href: "/media/press-release" },
      { name: "MEDIA GALLERY", href: "/media/gallery" },
      { name: "PRESS CONTACT", href: "/media/press-contact" },
    ],
  },
  {
    name: "CAREERS",
    href: "/careers",
    submenu: [
      { name: "WHY GALAXY PACKTECH?", href: "/careers/why-join" },
      { name: "LEARNING AND DEVELOPMENT", href: "/careers/learning" },
      { name: "CHOOSE YOUR PATH", href: "/careers/paths" },
      { name: "VOX POPULI", href: "/careers/testimonials" },
      { name: "BECAUSE YOU MATTER", href: "/careers/benefits" },
    ],
  },
  {
    name: "CONTACT US",
    href: "/contact",
    submenu: [
      { name: "SUPPORT", href: "/contact/support" },
      { name: "ENQUIRY", href: "/contact/enquiry" },
    ],
  },
];

const topNavLinks = [
  { name: "GALLERY", href: "/gallery" },
  { name: "BLOGS", href: "/blogs" },
  { name: "VIDEO", href: "/video" },
  { name: "TECHNOLOGY", href: "/technology" },
  { name: "FAQ", href: "/faq" },
  { name: "E-CATALOG", href: "/e-catalog" },
];

const getAllSearchableItems = () => {
  const allItems = [];

  navItems.forEach((item) => {
    allItems.push({
      name: item.name,
      href: item.href,
      type: "main",
    });

    if (item.submenu) {
      item.submenu.forEach((subItem) => {
        if (typeof subItem === "object" && subItem.name) {
          allItems.push({
            name: subItem.name,
            href: subItem.href,
            type: "submenu",
          });
        } else if (subItem.type === "heading") {
          allItems.push({
            name: subItem.label,
            href: item.href,
            type: "heading",
          });
        }
      });
    }
  });

  topNavLinks.forEach((link) => {
    allItems.push({
      name: link.name,
      href: link.href,
      type: "top",
    });
  });

  return allItems;
};

const Navbar = () => {
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1100);
      if (window.innerWidth >= 1100) {
        setIsMobileMenuOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    const allItems = getAllSearchableItems();
    const results = allItems.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setSearchResults(results);
    setShowSearchResults(results.length > 0);
  }, [searchQuery]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveDropdown(null);
  };

  const toggleSearchBar = () => {
    setShowSearchBar(!showSearchBar);
    if (!showSearchBar) {
      setSearchQuery("");
      setShowSearchResults(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      handleSearchItemClick(searchResults[0].href);
    }
  };

  const handleSearchItemClick = (href) => {
    setSearchQuery("");
    setShowSearchResults(false);
    setShowSearchBar(false);
    setIsMobileMenuOpen(false);
    navigate(href);
  };

  return (
    <header className="w-full fixed top-0 left-0 shadow-md text-[#2C3E50] font-bold z-50">
      {/* Mobile Search Bar */}
      {isMobile && showSearchBar && (
        <div className="bg-white px-4 py-3 flex items-center border-b border-gray-200 relative">
          <input
            type="text"
            placeholder="Search products, pages..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#EF7F1A] text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSearchResults(true)}
          />
          <button
            className="bg-[#EF7F1A] text-white px-4 py-2 rounded-r-md hover:bg-[#FFA726] transition-colors"
            onClick={handleSearch}
          >
            <Search size={18} />
          </button>

          {showSearchResults && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-md border border-gray-200 max-h-60 overflow-y-auto z-50">
              <ul>
                {searchResults.slice(0, 5).map((result, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleSearchItemClick(result.href)}
                      className="block w-full px-3 py-2 text-sm text-left hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center">
                        <span className="text-[#EF7F1A] mr-2">
                          {result.type === "main"
                            ? "📌"
                            : result.type === "submenu"
                            ? "🔗"
                            : result.type === "heading"
                            ? "📋"
                            : "🔖"}
                        </span>
                        {result.name}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Top Navbar */}
      <div className="flex items-center justify-between px-4 md:px-4 py-2 bg-white border-b border-[#D5EBA2]">
        <div className="flex items-center">
          {isMobile && (
            <button
              onClick={toggleMobileMenu}
              className="mr-2 text-[#2C3E50] hover:text-[#EF7F1A] transition-colors duration-300"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
          <div className="ml-2 md:ml-4">
            <Link to="/">
              <img
                className="h-12 w-28 hover:scale-105 transition-transform duration-300"
                src="/images/logo/Galaxy-Packtech-logo.png"
                alt="COMPANY LOGO"
              />
            </Link>
          </div>
        </div>

        {!isMobile && (
          <>
            <div className="text-sm w-1/2 text-center hidden md:block overflow-hidden text-[#2C3E50]">
              <div className="animate-marquee whitespace-nowrap">
                WELCOME TO OUR INNOVATIVE PLATFORM – EXPLORE THE FUTURE WITH OUR
                SUSTAINABLE SOLUTIONS – CREATING A BETTER TOMORROW TOGETHER
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-4 text-sm">
              {topNavLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.href}
                  className="hover:text-[#EF7F1A] transition-colors duration-300 uppercase whitespace-nowrap"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </>
        )}

        <div className="flex items-center gap-4">
          {isMobile && (
            <button
              onClick={toggleSearchBar}
              className="hover:text-[#EF7F1A] transition-colors duration-300 hover:scale-110"
            >
              <Search size={20} />
            </button>
          )}
          {!isMobile && (
            <Link
              to="/get-quote"
              className="bg-gradient-to-r from-[#EF7F1A] to-[#FFA726] text-white px-4 py-2 text-sm rounded hover:from-white hover:to-white hover:text-[#EF7F1A] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 font-bold uppercase border border-transparent hover:border-[#EF7F1A]"
            >
              GET A QUOTE
            </Link>
          )}
        </div>
      </div>

      {/* Desktop Navbar */}
      {!isMobile && (
        <div className="flex items-center justify-between px-6 py-1 pl-10 bg-[#D5EBA2] text-[#2C3E50] relative z-10">
          <ul className="flex gap-6 text-sm">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="relative group hover:text-[#EF7F1A]"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.href}
                  className="flex items-center gap-1 transition-colors duration-300 uppercase"
                >
                  {item.name}
                  {item.submenu && (
                    <ChevronDown
                      size={14}
                      className="group-hover:rotate-180 transition-transform duration-300"
                    />
                  )}
                </Link>

                {activeDropdown === index && item.submenu && (
                  <div className="absolute top-5 w-[500px] bg-[#D5EBA2] text-[#2C3E50] shadow-xl rounded-md border-2 border-[#EF7F1A] p-6 z-500 animate-dropdownIn origin-top overflow-hidden">
                    <div className="absolute inset-0 border-4 border-transparent animate-borderPulse rounded-md pointer-events-none"></div>

                    <div className="flex flex-col items-start gap-4 transform transition-all duration-500 group-hover:translate-x-2">
                      <img
                        src="/images/logo/Galaxy-Packtech-logo.png"
                        alt="Dropdown Logo"
                        className="w-40 h-auto object-contain mb-4 transition-transform duration-500 hover:scale-105"
                      />
                      <p className="text-sm font-medium animate-textReveal">
                        Explore more about {item.name} offerings and details.
                      </p>
                    </div>

                    <ul className="grid grid-cols-2 mt-3 gap-4 relative">
                      {item.submenu.map((subItem, idx) => {
                        if (
                          typeof subItem === "object" &&
                          subItem.type === "heading"
                        ) {
                          return (
                            <li
                              key={`heading-${idx}`}
                              className="col-span-2 text-base font-semibold text-[#2C3E50] uppercase mt-2 mb-1 animate-textReveal"
                            >
                              {subItem.label}
                            </li>
                          );
                        }

                        return (
                          <li
                            key={idx}
                            className="animate-submenuItem"
                            style={{ animationDelay: `${idx * 0.1}s` }}
                          >
                            <Link
                              to={subItem.href}
                              className="block px-4 py-2 bg-white rounded-md text-sm hover:bg-[#2C3E50] hover:text-white transition-all duration-300 uppercase shadow-sm hover:shadow-md transform hover:-translate-y-1 border-l-4 border-transparent hover:border-[#EF7F1A]"
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="absolute bottom-4 right-4 flex gap-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-3 h-3 bg-[#EF7F1A] rounded-full opacity-70 animate-float"
                          style={{ animationDelay: `${i * 0.3}s` }}
                        ></div>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}

            {/* Desktop Search */}
            <li className="relative">
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="px-3 py-1 border bg-white border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#EF7F1A] text-sm w-40 transition-all duration-300 focus:w-60"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSearchResults(true)}
                  onBlur={() =>
                    setTimeout(() => setShowSearchResults(false), 200)
                  }
                />
                <button
                  className="bg-[#EF7F1A] text-white px-3 py-1 rounded-r-md hover:bg-[#FFA726] transition-colors"
                  onClick={handleSearch}
                >
                  <Search size={16} />
                </button>
              </div>

              {showSearchResults && searchResults.length > 0 && (
                <div className="absolute top-8 right-0 w-64 bg-white shadow-lg rounded-md border border-gray-200 max-h-80 overflow-y-auto z-50">
                  <div className="p-2 border-b border-gray-200 bg-[#D5EBA2] text-sm font-semibold">
                    Search Results
                  </div>
                  <ul>
                    {searchResults.slice(0, 5).map((result, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleSearchItemClick(result.href)}
                          className="block w-full px-3 py-2 text-sm text-left hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center">
                            <span className="text-[#EF7F1A] mr-2">
                              {result.type === "main"
                                ? "📌"
                                : result.type === "submenu"
                                ? "🔗"
                                : result.type === "heading"
                                ? "📋"
                                : "🔖"}
                            </span>
                            {result.name}
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          </ul>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobile && isMobileMenuOpen && (
        <div className="bg-[#D5EBA2] text-[#2C3E50] w-full shadow-lg max-h-[90vh] overflow-y-auto">
          <div className="bg-white">
            <div className="p-2 text-xs text-center overflow-hidden text-[#2C3E50] border-b border-[#D5EBA2]">
              <div className="animate-marquee whitespace-nowrap">
                WELCOME TO OUR INNOVATIVE PLATFORM – EXPLORE THE FUTURE WITH OUR
                SUSTAINABLE SOLUTIONS – CREATING A BETTER TOMORROW TOGETHER
              </div>
            </div>

            <div className="p-3 grid grid-cols-3 gap-1 border-b border-[#D5EBA2]">
              {topNavLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.href}
                  className="text-xs text-center py-2 px-1 hover:text-[#EF7F1A] transition-colors duration-300 uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <ul className="py-2 px-2">
            {navItems.map((item, index) => (
              <li key={index} className="mb-1">
                <div className="flex items-center justify-between w-full py-3 px-3 uppercase font-bold hover:text-[#EF7F1A] transition-colors duration-300 bg-white rounded-md">
                  <Link
                    to={item.href}
                    className="flex-1 text-left"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.submenu && (
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === index ? null : index
                        )
                      }
                    >
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${
                          activeDropdown === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {activeDropdown === index && item.submenu && (
                  <div className="mt-1 mb-3 p-3 bg-white rounded-md">
                    <div className="flex flex-col items-start gap-2 mb-3">
                      <img
                        src="/images/logo/Galaxy-Packtech-logo.png"
                        alt="Dropdown Logo"
                        className="w-28 h-auto object-contain"
                      />
                      <p className="text-xs font-medium">
                        Explore more about {item.name} offerings and details.
                      </p>
                    </div>

                    <ul className="grid grid-cols-2 gap-2">
                      {item.submenu.map((subItem, idx) => {
                        if (
                          typeof subItem === "object" &&
                          subItem.type === "heading"
                        ) {
                          return (
                            <li
                              key={`heading-${idx}`}
                              className="col-span-2 text-xs font-semibold text-[#2C3E50] uppercase mt-1 mb-1"
                            >
                              {subItem.label}
                            </li>
                          );
                        }
                        return (
                          <li key={idx} className="col-span-1">
                            <Link
                              to={subItem.href}
                              className="block px-2 py-2 bg-[#D5EBA2] rounded text-xs hover:bg-[#2C3E50] hover:text-white transition-all duration-300 uppercase text-center"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="p-3 bg-white sticky bottom-0 border-t border-[#D5EBA2]">
            <Link
              to="/get-quote"
              className="block w-full bg-gradient-to-r from-[#EF7F1A] to-[#FFA726] text-white px-4 py-2 text-sm rounded hover:from-white hover:to-white hover:text-[#EF7F1A] transition-all duration-300 shadow-md hover:shadow-lg font-bold uppercase border border-transparent hover:border-[#EF7F1A] text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              GET A QUOTE
            </Link>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes dropdownIn {
          0% {
            opacity: 0;
            transform: translateY(-20px) scaleY(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scaleY(1);
          }
        }
        .animate-dropdownIn {
          animation: dropdownIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)
            forwards;
        }

        @keyframes borderPulse {
          0% {
            border-color: rgba(239, 127, 26, 0);
          }
          50% {
            border-color: rgba(239, 127, 26, 0.3);
          }
          100% {
            border-color: rgba(239, 127, 26, 0);
          }
        }
        .animate-borderPulse {
          animation: borderPulse 3s ease-in-out infinite;
        }

        @keyframes submenuItem {
          0% {
            opacity: 0;
            transform: translateX(10px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-submenuItem {
          animation: submenuItem 0.5s ease-out forwards;
        }

        @keyframes textReveal {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
        .animate-textReveal {
          animation: textReveal 1s ease-out forwards;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-float {
          animation: float 2s ease-in-out infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
      `}</style>
    </header>
  );
};

export default Navbar;
