import { Link } from "react-router-dom";
import { ExternalLink, ShieldCheck, Activity } from "lucide-react";
import { SchedulerLogo } from "@/components/ui/scheduler-logo";

interface SiteFooterProps {
  variant?: "home" | "architecture";
}

export function SiteFooter({ variant = "home" }: SiteFooterProps) {
  const isArchitecture = variant === "architecture";

  return (
    <footer
      className={`relative min-h-[380px] overflow-hidden border-t border-white/10 bg-[#080A0F] flex flex-col justify-between ${
        isArchitecture ? "mt-16" : ""
      }`}
    >
      {/* Ambient background video */}
      <video
        src="/27725-365890983_medium.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
      />

      {/* Gradient scrim for readability and seamless edge blending */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080A0F] via-[#080A0F]/55 to-[#080A0F]/95 backdrop-blur-[1px]"
      />

      {/* Main footer content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between gap-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & description */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <SchedulerLogo size="md" withPulse={true} />
              <div>
                <h3 className="font-display text-base font-semibold tracking-tight text-white">
                  Distributed Job Scheduler
                </h3>
                <p className="text-xs text-slate-400">
                  {isArchitecture
                    ? "Control Plane Architecture v1.0.0"
                    : "Enterprise Control Plane v1.0.0"}
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300/90">
              High-throughput, fault-tolerant distributed task orchestration with
              deterministic scheduling, dead-letter recovery, and real-time
              observability.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-sm">
              <Activity className="h-3.5 w-3.5" />
              <span>All Control Plane Systems Operational</span>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="md:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3 text-sm">
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Platform
              </h4>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link
                    to="/architecture"
                    className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
                  >
                    Architecture Spec
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard"
                    className="hover:text-white transition-colors"
                  >
                    Control Plane Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Operations
              </h4>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <Link
                    to="/jobs"
                    className="hover:text-white transition-colors"
                  >
                    Job Queues
                  </Link>
                </li>
                <li>
                  <Link
                    to="/workers"
                    className="hover:text-white transition-colors"
                  >
                    Worker Nodes
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dead-letter-queue"
                    className="hover:text-white transition-colors"
                  >
                    Dead-Letter Queue
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Access &amp; Source
              </h4>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <Link
                    to="/login"
                    className="hover:text-white transition-colors"
                  >
                    Control Plane Access
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="hover:text-white transition-colors"
                  >
                    Create Workspace
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/Rajkaran-122/distributed_job_scheduler"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span>GitHub Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Distributed Job Scheduler. Built for
            reliable distributed execution.
          </p>
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
            <span>Idempotent · Lease-Locked · Observable</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
