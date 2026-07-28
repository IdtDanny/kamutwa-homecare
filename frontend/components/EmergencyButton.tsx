'use client';
import { useState } from 'react';

export function EmergencyButton() {
  const [open, setOpen] = useState(false);

  const handleCall = () => {
    // In production, redirect to a dedicated emergency page or call a Twilio number
    window.open('tel:+250788123456', '_self');
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl z-40 animate-pulse"
        aria-label="Emergency Contact"
      >
        🚨
      </button>

      {/* Confirmation Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Emergency Call</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Do you need immediate medical assistance? This will call Kamutwa Health's emergency line.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={handleCall}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
              >
                Call Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}