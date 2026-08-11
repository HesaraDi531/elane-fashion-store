import React from 'react';

export default function Account() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-8">
      <div className="border-b border-beige-200 pb-6">
        <h1 className="text-3xl font-serif text-charcoal-900">Account Overview</h1>
        <p className="text-xs text-muted-600 uppercase tracking-widest mt-1">Manage orders, addresses, and saved pieces</p>
      </div>

      <div className="p-6 bg-ivory-100 border border-beige-200 space-y-2">
        <p className="text-sm font-serif text-charcoal-900">Welcome back, Client</p>
        <p className="text-xs text-muted-600">Demo account profile initialized for ÉLANE store.</p>
      </div>
    </div>
  );
}