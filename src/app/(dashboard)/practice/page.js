"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function PracticePage() {
  const [status, setStatus] = useState("idle");

  const startRecording = () => setStatus("recording");
  const stopRecording = () => {
    setStatus("processing");
    setTimeout(() => setStatus("complete"), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in-up">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Daily Practice</h1>
        <p className="text-gray-400">Speak clearly and avoid technical jargon.</p>
      </header>

      <div className="bg-[#050505] border border-white/10 rounded-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[50px] pointer-events-none rounded-full"></div>
        
        <h2 className="text-xl md:text-2xl font-medium text-white leading-relaxed mb-8">
          &quot;Explain the benefits of a decoupled microservices architecture to a non-technical stakeholder.&quot;
        </h2>

        <div className="flex flex-col items-center justify-center min-h-[200px] border-t border-white/10 pt-8 mt-4">
          {status === "idle" && (
            <Button variant="glow" onClick={startRecording} className="px-8 py-8 rounded-full">
              Start Recording
            </Button>
          )}

          {status === "recording" && (
            <div className="text-center space-y-4">
              <Button onClick={stopRecording} className="px-8 py-8 rounded-full bg-red-600 hover:bg-red-500 text-white shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                Stop Recording
              </Button>
              <p className="text-red-400 font-mono animate-pulse">00:14 / 02:00</p>
            </div>
          )}

          {status === "processing" && (
            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-2 border-t-blue-500 border-white/10 animate-spin mx-auto"></div>
              <p className="text-blue-400 font-medium">Processing Pipeline...</p>
              <p className="text-xs text-gray-500">Uploading to S3 &rarr; RabbitMQ &rarr; STT</p>
            </div>
          )}

          {status === "complete" && (
            <div className="w-full text-left animate-fade-in space-y-6">
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-2">Faster-Whisper Transcription</h4>
                <p className="text-gray-300 text-sm p-4 bg-white/5 rounded-lg border border-white/5">
                  &quot;We need to ensure that the microservices architecture can handle the load...&quot;
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-blue-400 mb-2">OpenRouter LLM Feedback</h4>
                <p className="text-gray-300 text-sm p-4 bg-blue-500/5 rounded-lg border border-blue-500/10 leading-relaxed">
                  Great job avoiding overly technical terms! Your clarity was excellent. To improve, try comparing microservices to a team of specialized workers.
                </p>
              </div>
              <Button variant="secondary" onClick={() => setStatus("idle")} size="sm">
                Try Again
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
