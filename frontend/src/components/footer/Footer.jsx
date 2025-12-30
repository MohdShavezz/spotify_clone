const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 px-6 md:px-16 py-12 mt-12">
      {/* Top Section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Jobs</li>
            <li className="hover:text-white cursor-pointer">For the Record</li>
          </ul>
        </div>

        {/* Communities */}
        <div>
          <h4 className="text-white font-semibold mb-4">Communities</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">For Artists</li>
            <li className="hover:text-white cursor-pointer">Developers</li>
            <li className="hover:text-white cursor-pointer">Advertising</li>
            <li className="hover:text-white cursor-pointer">Investors</li>
            <li className="hover:text-white cursor-pointer">Vendors</li>
          </ul>
        </div>

        {/* Useful links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Useful links</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Support</li>
            <li className="hover:text-white cursor-pointer">Free Mobile App</li>
            <li className="hover:text-white cursor-pointer">Popular by Country</li>
            <li className="hover:text-white cursor-pointer">Import your music</li>
          </ul>
        </div>

        {/* Plans */}
        <div>
          <h4 className="text-white font-semibold mb-4">Spotify Plans</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Premium Lite</li>
            <li className="hover:text-white cursor-pointer">Premium</li>
            <li className="hover:text-white cursor-pointer">Premium Platinum</li>
            <li className="hover:text-white cursor-pointer">Premium Student</li>
            <li className="hover:text-white cursor-pointer">Spotify Free</li>
          </ul>
        </div>

        {/* Social Icons */}
        <div className="flex lg:justify-end gap-4">
          {[<i className="fa fa-facebook-f"></i>,
           <i className="fa fa-twitter"></i>,
            <i className="fa fa-instagram"></i>].map((icon,c) => (
            <div
              key={c}
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white cursor-pointer hover:bg-gray-700"
            >
              {icon}
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800 my-10"></div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm">
        <div className="flex flex-wrap gap-4">
          <span className="hover:text-white cursor-pointer">Legal</span>
          <span className="hover:text-white cursor-pointer">
            Safety & Privacy Center
          </span>
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Cookies</span>
          <span className="hover:text-white cursor-pointer">About Ads</span>
          <span className="hover:text-white cursor-pointer">Accessibility</span>
        </div>

        <div className="text-gray-500">
           © {new Date().getFullYear()} Spotify AB
        </div>
      </div>
    </footer>
  );
};

export default Footer;
