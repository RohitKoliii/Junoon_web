import { FiFacebook } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { AiOutlineLinkedin } from "react-icons/ai";
import { FaXTwitter } from "react-icons/fa6";

import {Link} from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-200/40 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <img
                src="/images/logo.jpeg"
                alt="Herbal Fair 2025 Logo"
                className="h-[50px] object-contain rounded-lg"
              />
            </div>
              <p className="font-heading font-bold text-center text-md">
                Junoon Capital Service
              </p>
            <p className="text-muted-foreground text-center text-sm leading-relaxed">
              Best Innovation Financial Inclusion
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-0.5">
              <li>
                <Link
                  to="/about"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/our-investors-lenders"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-events"
                >
                  Partners
                </Link>
              </li>
              <li>
                <Link
                  to="/grievance-redressal"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-products"
                >
                  Grievance Redressal
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-contact"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-contact"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="font-heading font-semibold mb-2">Important Links</h4>
            <ul className="space-y-0.5">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-stall-enquiry"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/refund-policy"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-condition"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Terms & Conditions 
                </Link>
              </li>
              <li>
                <Link
                  to="/account-aggregator-term"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Account Aggregator Term
                </Link>
              </li>
              <li>
                <Link
                  to="/account-aggregator-policy"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Account Aggregator Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-3">
              {[
                { icon: FiFacebook, label: "Facebook", id: "facebook", url: "https://www.facebook.com/people/Junoon-Capital/100089056193621/" },
                { icon: FaXTwitter, label: "Twitter", id: "twitter" , url : "https://x.com/Junoon_Capital"},
                { icon: FaInstagram, label: "Instagram", id: "instagram", url : "https://www.instagram.com/junooncapital/" },
                { icon: AiOutlineLinkedin, label: "LinkedIn", id: "linkedin", url : "https://www.linkedin.com/in/junoon-capital-services-pvt-ltd-55b4a4261/" },
              ].map(({ icon: Icon, label, id , url}) => (
                <Link
                  key={id}
                  to={url || "/"}
                  target="_blank"
                  aria-label={label}
                  data-testid={`link-${id}`}
                  className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                >
                  <Icon className="w-5 h-5 text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-primary/20 pt-8">
          <p className="text-center text-sm text-muted-foreground">
           © Copyright <span className="font-semibold">Junoon Capital Services Pvt Ltd.</span> All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}