import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import axios from "axios";
import { useSelector } from "react-redux";
import { serverUrl } from "../App";

const STARTER_TESTIMONIALS = [
  {
    _id: "s1",
    name: "Aarav Mehta",
    role: "Indie SaaS Founder",
    rating: 5,
    message: "Spoke my idea into the mic and ChatCraft built a full 4-page landing site in under a minute.",
  },
  {
    _id: "s2",
    name: "Priya Sharma",
    role: "UI/UX Designer",
    rating: 5,
    message: "The live split preview and instant follow-up edits saved me two days of boilerplate setup.",
  },
  {
    _id: "s3",
    name: "Rohan Verma",
    role: "Full-Stack Developer",
    rating: 5,
    message: "Zero broken links, clean responsive CSS Grid out of the box, and one-click live URL sharing.",
  },
  {
    _id: "s4",
    name: "Neha Kapoor",
    role: "Freelance Consultant",
    rating: 5,
    message: "I pitched a client with a live prototype generated during our discovery call. Instant win.",
  },
  {
    _id: "s5",
    name: "Kabir Singh",
    role: "Student Builder",
    rating: 5,
    message: "Continuous voice input makes iterating on colors and sections feel like talking to a co-founder.",
  },
  {
    _id: "s6",
    name: "Ananya Iyer",
    role: "E-Commerce Owner",
    rating: 5,
    message: "Launched my storefront MVP without writing a single line of CSS manually.",
  },
];

function TestimonialCard({ item }) {
  const initials = (item.name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-80 shrink-0 mx-3 p-5 rounded-2xl bg-[#0f0f12]/90 border border-white/10 backdrop-blur-xl shadow-lg hover:border-purple-500/40 transition">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-tight">{item.name}</p>
            <p className="text-[11px] text-zinc-400">{item.role}</p>
          </div>
        </div>
        <div className="text-amber-400 text-xs tracking-wider">
          {"★".repeat(item.rating || 5)}
        </div>
      </div>
      <p className="text-xs text-zinc-300 leading-relaxed">“{item.message}”</p>
    </div>
  );
}

export default function TestimonialsAndFeedback() {
  const { userData } = useSelector((state) => state.user || {});
  const [items, setItems] = useState(STARTER_TESTIMONIALS);
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState("General");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (userData?.name) setName(userData.name);
  }, [userData]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data } = await axios.get(`${serverUrl}/api/feedback`);
        if (Array.isArray(data) && data.length > 0) {
          setItems([...data, ...STARTER_TESTIMONIALS]);
        }
      } catch {
        // Fallback to starter testimonials
      }
    };
    fetchTestimonials();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg("");
    setErrorMsg("");
    setSubmitting(true);

    try {
      const { data } = await axios.post(
        `${serverUrl}/api/feedback`,
        {
          name: name.trim(),
          role: role.trim() || "ChatCraft Creator",
          rating,
          category,
          message: message.trim(),
        },
        { withCredentials: true }
      );

      if (data?.feedback && data.feedback.rating >= 4) {
        setItems((prev) => [data.feedback, ...prev]);
      }

      setMessage("");
      setStatusMsg("Feedback saved! Thank you for helping improve ChatCraft.ai.");
      setTimeout(() => {
        setModalOpen(false);
        setStatusMsg("");
      }, 1400);
    } catch (err) {
      setErrorMsg(err?.response?.data?.message || "Could not submit feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const half = Math.ceil(items.length / 2);
  const rowOne = items.slice(0, half);
  const rowTwo = items.slice(half);

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Header + CTA */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-12">
        <span className="inline-block mb-3 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-purple-300">
          Loved by Creators & Builders
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Built with Feedback from{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Real Users
          </span>
        </h2>
        <p className="text-sm text-zinc-400 max-w-xl mx-auto mb-6">
          See what developers, founders, and designers are shipping with ChatCraft.ai—or drop your own review below.
        </p>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setModalOpen(true)}
          className="px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold shadow-lg cursor-pointer"
        >
          ★ Leave Feedback
        </motion.button>
      </div>

      {/* Floating Dual Marquee Rows with Edge Fade */}
      <div
        className="marquee-wrapper space-y-5 relative"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="animate-marquee-left">
          {[...rowOne, ...rowOne].map((item, idx) => (
            <TestimonialCard key={`r1-${item._id}-${idx}`} item={item} />
          ))}
        </div>

        <div className="animate-marquee-right">
          {[...rowTwo, ...rowTwo].map((item, idx) => (
            <TestimonialCard key={`r2-${item._id}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      {/* Floating Feedback Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-xl px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md p-[1px] rounded-3xl bg-gradient-to-br from-purple-500/40 via-blue-500/30 to-transparent"
            >
              <div className="rounded-3xl bg-[#0b0b0b] border border-white/10 p-7 text-left">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-white">Share Your Feedback</h3>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="text-zinc-400 hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`text-2xl transition cursor-pointer ${
                            star <= rating ? "text-amber-400 scale-110" : "text-zinc-600"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="h-10 px-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-400/60"
                    />
                    <input
                      type="text"
                      placeholder="Role (e.g. Developer)"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="h-10 px-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-400/60"
                    />
                  </div>

                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#141418] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-400/60"
                  >
                    <option value="General">General Experience</option>
                    <option value="AI Generation">AI Website Generation</option>
                    <option value="UI/UX">UI / Design</option>
                    <option value="Feature Request">Feature Request</option>
                  </select>

                  <textarea
                    rows={3}
                    placeholder="What did you build, or what should we improve next?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    maxLength={500}
                    className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-400/60 resize-none"
                  />

                  {errorMsg && (
                    <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                      {errorMsg}
                    </p>
                  )}

                  {statusMsg && (
                    <p className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">
                      {statusMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-11 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold shadow-lg hover:opacity-95 transition disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? "Submitting..." : "Submit Feedback"}
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}