import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="text-base-content py-10 bg-gray-900 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Branding */}
        <div>
          <h1 className="text-2xl font-bold text-primary mb-2">Pulse Forum</h1>
          <p className="text-sm">
            PulseForum is a collaborative space where ideas are shared, voted, and grow together.
          </p>
          <div className="flex gap-4 mt-4 text-2xl">
            <a href="https://www.facebook.com/share/1Kbp1gGSsk/" className="hover:text-blue-500"><FaFacebook /></a>
            <a href="https://github.com/pdp43" className="hover:text-gray-800"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/proyash-das-bb667b267/" className="hover:text-blue-700"><FaLinkedin /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="footer-title">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="/" className="link link-hover">Home</a></li>
            <li><a href="/membership" className="link link-hover">Membership</a></li>
            <li><a href="/login" className="link link-hover">Join Us</a></li>
          </ul>
        </div>

        {/* Newsletter or Contact */}
        <div>
          <h2 className="footer-title">Subscribe</h2>
          <p className="text-sm mb-2">Get the latest announcements and updates.</p>
          <div className="form-control w-full">
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
            />
            <button className="btn btn-primary mt-2 w-full">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center pt-10 text-sm text-gray-500">
        © {new Date().getFullYear()} Pulse Forum. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
