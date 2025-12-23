import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaMediumM,
  FaPinterestP,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1c1c1c] text-gray-300">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 py-20">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_2fr] gap-16">

          <div className="flex flex-col">

            <div className="flex flex-col gap-3 bg-[#2a2a2a] rounded-2xl px-5 py-4 w-full max-w-sm mb-10">
              <input
                type="email"
                placeholder="Enter Your Email Here"
                className="bg-transparent outline-none text-sm placeholder-gray-400 w-full"
              />
              <button className="bg-black text-white px-4 py-2 rounded-xl text-sm">
                Subscribe To Newsletter
              </button>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-snug">
              Signup and start enjoying the benefits today!
            </h2>

            <button className="mt-8 w-fit px-6 py-3 bg-purple-700 text-white rounded-lg font-medium hover:bg-purple-800 transition">
              Sign Up To Lilypads
            </button>

            <div className="mt-10 flex gap-4 flex-wrap">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaMediumM, FaPinterestP].map(
                (Icon, i) => (
                  <div
                    key={i}
                    className="w-11 h-11 rounded-full bg-white text-purple-700 flex items-center justify-center"
                  >
                    <Icon size={18} />
                  </div>
                )
              )}
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <div className="w-px bg-gray-700 h-full" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">

            <div className="space-y-3">
              <img
                src="/icon.png"
                alt="Lilypads icon"
                className="w-16 sm:w-18 lg:w-20 mb-2"
              />

              <h4 className="text-white font-semibold">
                Reach Us At
              </h4>

              <p className="text-sm leading-relaxed">
                6751 Columbia Gateway Dr.
                <br />
                3rd Floor, Columbia,
                <br />
                MD 21046
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Network</h4>
              <ul className="space-y-2 text-sm">
                <li>Community</li>
                <li>Investor</li>
                <li>Broker</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>Invest</li>
                <li>Discover</li>
                <li>Transact</li>
                <li>Manage</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Technology</h4>
              <ul className="space-y-2 text-sm">
                <li>Artificial Intelligence</li>
                <li>Block Chain</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Highlights</h4>
              <ul className="space-y-2 text-sm">
                <li>Impact of COVID-19 on industry</li>
                <li>Commercial lending insights</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Our Story</h4>
              <ul className="space-y-2 text-sm">
                <li>Approach</li>
                <li>About Us</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">
                Knowledge Center
              </h4>
              <ul className="space-y-2 text-sm">
                <li>Resource</li>
                <li>Blog</li>
              </ul>
            </div>

          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-gray-700 text-center text-sm text-gray-400">
          © 2025 Lilypads. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
