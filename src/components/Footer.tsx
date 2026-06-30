import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050505] text-[#94a3b8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-5">
              <img
                src="/images/kh-logo.png"
                alt="KH Kit Builder"
                className="h-12 w-auto object-contain drop-shadow-[0_0_16px_rgba(0,229,255,0.35)]"
              />
              <span className="font-bold tracking-wide kh-gradient-text uppercase">KH Kit Builder</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              The ultimate 3D kit customizer. Build your perfect kit with full
              front, back, sleeve and 3D controls.
            </p>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest mb-5 text-sm">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-[#00e5ff] transition uppercase tracking-wider">Home</Link></li>
              <li><Link href="/kit-designer-pro" className="hover:text-[#00e5ff] transition uppercase tracking-wider">Kit Designer</Link></li>
              <li><Link href="/categories" className="hover:text-[#00e5ff] transition uppercase tracking-wider">Categories</Link></li>
              <li><Link href="/contact" className="hover:text-[#00e5ff] transition uppercase tracking-wider">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest mb-5 text-sm">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>khahmed2055@gmail.com</li>
              <li>+92 322 222 5074</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs uppercase tracking-widest">
          &copy; {new Date().getFullYear()} KH Kit Builder. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
