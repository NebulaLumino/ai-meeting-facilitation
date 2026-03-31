"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function MeetingFacilitationPage() {
  const [form, setForm] = useState({
    meetingType: "",
    goal: "",
    participants: "",
    participantDynamics: "",
    duration: "",
    isVirtual: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Meeting Type:** ${form.meetingType || "Not specified"}
**Goal:** ${form.goal || "Not specified"}
**Participants:** ${form.participants || "Not specified"}
**Participant Dynamics:** ${form.participantDynamics || "Not specified"}
**Duration:** ${form.duration || "Not specified"}
**Virtual or In-Person:** ${form.isVirtual || "Not specified"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(330, 70%, 55%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(330, 70%, 55%)" }}>📋 Meeting Facilitation Guide</h1>
          <p className="text-gray-400 text-sm mt-1">Generate agendas and facilitation techniques for productive meetings</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(330, 70%, 55%)" }}>Meeting Type *</label>
                <select name="meetingType" value={form.meetingType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500/60">
                  <option value="">Select type</option>
                  <option value="brainstorm">Brainstorm / Ideation</option>
                  <option value="decision-making">Decision-Making</option>
                  <option value="status-update">Status Update</option>
                  <option value="one-on-one">One-on-One</option>
                  <option value="retrospective">Retrospective / Review</option>
                  <option value="kickoff">Project Kickoff</option>
                  <option value="conflict">Conflict Resolution Meeting</option>
                  <option value="planning">Strategic Planning</option>
                  <option value="standup">Daily Standup</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(330, 70%, 55%)" }}>Meeting Goal *</label>
                <textarea name="goal" value={form.goal} onChange={handleChange} required rows={2} placeholder="What must be accomplished by the end of this meeting?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-rose-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(330, 70%, 55%)" }}>Participants *</label>
                <textarea name="participants" value={form.participants} onChange={handleChange} required rows={2} placeholder="Who will be there? List roles or names..." className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-rose-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(330, 70%, 55%)" }}>Participant Dynamics</label>
                <textarea name="participantDynamics" value={form.participantDynamics} onChange={handleChange} rows={2} placeholder="Any tensions, dominant voices, quiet members, or power dynamics to be aware of?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-rose-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(330, 70%, 55%)" }}>Meeting Duration</label>
                <select name="duration" value={form.duration} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500/60">
                  <option value="">Select</option>
                  <option value="15-min">15 Minutes</option>
                  <option value="30-min">30 Minutes</option>
                  <option value="45-min">45 Minutes</option>
                  <option value="60-min">60 Minutes</option>
                  <option value="90-min">90 Minutes</option>
                  <option value="2-hour">2 Hours</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(330, 70%, 55%)" }}>Virtual or In-Person?</label>
                <select name="isVirtual" value={form.isVirtual} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500/60">
                  <option value="">Select</option>
                  <option value="in-person">In-Person</option>
                  <option value="virtual">Virtual (Video Call)</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(330, 70%, 45%)" : "hsl(330, 70%, 55%)" }}>
                {loading ? "Generating Guide..." : "Generate Meeting Guide"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(330, 70%, 55%)" }}>Your Meeting Facilitation Guide</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">📋</div><p className="text-sm">Your guide will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
