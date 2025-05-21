import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">HobbyHub</h1>
          <p className="text-sm">
            Connect with local hobbyists, join exciting groups, and build a community around your passion!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:underline">🏠 Home</a></li>
            <li><a href="/my-groups" className="hover:underline">👥 My Groups</a></li>
            <li><a href="/create-group" className="hover:underline">➕ Create Group</a></li>
            <li><a href="/all-groups" className="hover:underline">🌐 Browse Groups</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">📧 Email: support@hobbyhub.com</p>
          <p className="text-sm">📍 Location: Dhaka, Bangladesh</p>
        </div>

        {/* Social Media */}
        <div>
        <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
        <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-white" aria-label="Facebook">
            <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white" aria-label="Twitter">
            <FaTwitter />
            </a>
            <a href="#" className="hover:text-white" aria-label="Instagram">
            <FaInstagram />
            </a>
            <a href="#" className="hover:text-white" aria-label="LinkedIn">
            <FaLinkedinIn />
            </a>
        </div>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-700 text-center text-sm pt-4">
        &copy; {new Date().getFullYear()} HobbyHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
