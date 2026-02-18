// src/components/Footer.tsx
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black py-16 text-gray-500 text-sm border-t border-white/10">
      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        <div className="col-span-2 lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600" />
            <span className="text-xl font-bold tracking-tighter text-white">NexLink AI</span>
          </div>
          <p className="mb-6 max-w-sm">
            The bridge between physical assets and digital intelligence. 
            Automating the future of professional connectivity.
          </p>
          <div className="flex gap-4">
            {[Github, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="hover:text-white transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Platform</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">Adaptive Routing</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Analytics 2.0</a></li>
            <li><a href="#" className="hover:text-white transition-colors">CRM Integrations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">API Access</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Legal</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center">
        &copy; {new Date().getFullYear()} NexLink AI Inc. All rights reserved.
      </div>
    </footer>
  );
}
