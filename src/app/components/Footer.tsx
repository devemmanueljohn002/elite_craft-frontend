import { FaFacebookF, FaTwitter, 
  FaInstagram, 
  FaLinkedinIn, 
  FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-4 text-sm text-gray-700">
        
        {/* Brand Info */}
        <div>
          <h3 className="font-bold text-lg mb-2">EliteCraft</h3>
          <p className="text-gray-600">
            Premium handcrafted furniture for every Nigerian home.
            Delivered within 7 days.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-2">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-indigo-600 cursor-pointer">Shop</li>
            <li className="hover:text-indigo-600 cursor-pointer">Cart</li>
            <li className="hover:text-indigo-600 cursor-pointer">Account</li>
            <li className="hover:text-indigo-600 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-bold text-lg mb-2">Follow Us</h3>
          <div className="flex space-x-4 mt-2 text-gray-600">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* CEO Contact */}
        <div>
          <h3 className="font-bold text-lg mb-2">CEO Contact</h3>
          <p className="flex items-center gap-2">
            <FaEnvelope /> john.gabriel@elitecraft.com
          </p>
          <p>📞 +234 913 662 4554</p>
        </div>
      </div>

      <div className="text-center text-xs py-4 text-gray-500 border-t border-gray-200">
        © {new Date().getFullYear()} EliteCraft. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
