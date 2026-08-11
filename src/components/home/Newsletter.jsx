import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-ivory-100 px-6 text-center border-t border-beige-200">
      <div className="max-w-md mx-auto space-y-4">
        <h2 className="text-3xl font-serif text-charcoal-900">Stay in the know.</h2>
        <p className="text-xs text-muted-700 leading-relaxed font-light">
          New collections, exclusive releases, and editorial stories directly from ÉLANE.
        </p>

        {subscribed ? (
          <div className="p-4 bg-ivory-50 border border-beige-300 text-xs font-medium text-charcoal-900 uppercase tracking-widest">
            Thank you for subscribing to ÉLANE.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 pt-2">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 bg-ivory-50 border border-beige-300 text-xs text-charcoal-900 focus:outline-none focus:border-charcoal-900" 
              required 
            />
            <button 
              type="submit" 
              className="px-6 py-3 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-widest font-medium hover:bg-charcoal-800 transition-colors"
            >
              SUBSCRIBE
            </button>
          </form>
        )}
      </div>
    </section>
  );
}