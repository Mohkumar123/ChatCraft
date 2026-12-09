import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Feedback() {
  const { userData } = useSelector((state) => state.user);
  const [category, setCategory] = useState('Feature Request');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs uppercase tracking-wider text-purple-400 font-semibold">
              ChatCraft.ai
            </span>
            <h1 className="text-2xl font-bold mt-1">Share Your Feedback</h1>
          </div>
          <Link
            to="/"
            className="text-sm text-zinc-400 hover:text-white transition"
          >
            ← Back Home
          </Link>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-xl">
              ✓
            </div>
            <h2 className="text-xl font-semibold">Thanks for your feedback!</h2>
            <p className="text-sm text-zinc-400">
              Your input helps improve ChatCraft.ai’s AI generation and editor experience.
            </p>
            <button
              onClick={() => {
                setMessage('');
                setSubmitted(false);
              }}
              className="mt-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-medium transition"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {userData && (
              <div className="text-xs text-zinc-400 bg-zinc-800/60 px-3.5 py-2.5 rounded-lg border border-zinc-700/50">
                Submitting as <span className="text-white font-medium">{userData.name || userData.email}</span>
              </div>
            )}

            <div>
              <label className="block text-sm text-zinc-300 mb-2">Category</label>
              <div className="grid grid-cols-3 gap-2">
                {['Feature Request', 'Bug Report', 'UI / UX'].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium border transition ${
                      category === item
                        ? 'bg-purple-600/20 border-purple-500 text-purple-300'
                        : 'bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-zinc-300 mb-2">
                Rating: <span className="text-purple-400 font-semibold">{rating} / 5</span>
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className={`w-10 h-10 rounded-lg text-lg transition ${
                      star <= rating
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                        : 'bg-zinc-800 text-zinc-500 border border-zinc-700'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-zinc-300 mb-2">Message</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what worked well or what we should build next..."
                className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 font-medium text-sm transition cursor-pointer"
            >
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}