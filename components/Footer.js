"use client"
import { Eye, Github, Twitter, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-6 px-6 border-t border-white/5 bg-[#0B0B12]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-purple-600 rounded-md">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white font-poppins">UNSEEN</span>
          </div>
          <p className="text-zinc-500 text-sm leading-relaxed mb-2">
            The future of digital reputation and anonymous social networking. Be seen for what you say, not who you are.
          </p>
          <div className="flex gap-3">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
              <Twitter className="w-5 h-5 text-zinc-400" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
              <Instagram className="w-5 h-5 text-zinc-400" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
              <Github className="w-5 h-5 text-zinc-400" />
            </a>
          </div>
        </div>
        <div className='grid grid-cols-2  gap-2 md:gap-6'>
          <div >
            <h4 className="text-white font-semibold mb-1">Platform</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Reputation</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Global Feed</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">API</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-1">Company</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-purple-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Support</a></li>
            </ul>
          </div>
        </div>



        {/* <div>
          <h4 className="text-white font-semibold mb-6">Newsletter</h4>
          <p className="text-sm text-zinc-500 mb-4">Get the latest updates from the shadows.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-500 w-full"
            />
            <button className="bg-purple-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-500 transition-all">
              Join
            </button>
          </div>
        </div> */}
      </div>
      <div className="max-w-7xl mx-auto mt-6 pt-8 border-t border-white/5 text-center">
        <p className="text-zinc-600 text-xs">
          © {new Date().getFullYear()} Unseen From PaperKite Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
