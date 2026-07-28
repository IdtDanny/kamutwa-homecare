// frontend/components/Footer.tsx
export function Footer() {
  return (
    <footer className="bg-blue-200 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 dark:text-white">Kamutwa Health</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Bridging the gap between rural communities and quality healthcare in Rwanda.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 dark:text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Our Services</a></li>
              <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 dark:text-white">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>Kamutwa, Rwanda</li>
              <li>+250 788 123 456</li>
              <li>info@kamutwahealth.rw</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 dark:text-white">Follow Us</h4>
            <div className="flex space-x-4">
              {/* Simple social icons placeholders */}
              <span className="text-gray-400">FB</span>
              <span className="text-gray-400">TW</span>
              <span className="text-gray-400">IG</span>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500 dark:text-gray-500">
          &copy; {new Date().getFullYear()} Kamutwa Post Health Center. All rights reserved.
        </div>
      </div>
    </footer>
  );
}