import { Heart, HeartPulse } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-teal-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <HeartPulse className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-lg">HealthFab</span>
            </div>
            <p className="text-teal-200 text-sm leading-relaxed">
              Affordable ENT & Physiotherapy guidance. Your health, made
              accessible.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-3 text-teal-100">Quick Links</h4>
            <ul className="space-y-2 text-sm text-teal-200">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  className="hover:text-white transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="/consult"
                  className="hover:text-white transition-colors"
                >
                  Get Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-3 text-teal-100">Services</h4>
            <ul className="space-y-2 text-sm text-teal-200">
              <li>ENT Consultation</li>
              <li>Physiotherapy Guidance</li>
              <li>Premium Membership</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-teal-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-teal-300">
          <p>© {year} HealthFab. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with{" "}
            <Heart className="w-3.5 h-3.5 text-red-400 fill-current" /> using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-200 hover:text-white transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
