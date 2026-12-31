import { useState } from 'react';
import { AlertCircle, GraduationCap, Info, Loader2, ShieldCheck, X } from 'lucide-react';
import type { AuthFeedback } from '../lib/firebase';
import { GoogleLogo } from './GoogleLogo';
import campusQuadImg from '../assets/images/campus_quad_welcome_1794657201758.jpg';

interface SignInPageProps {
  signingIn: boolean;
  error: AuthFeedback | null;
  isConfigured: boolean;
  onSignIn: () => Promise<void>;
  onDismissError: () => void;
}

export function SignInPage({
  signingIn,
  error,
  isConfigured,
  onSignIn,
  onDismissError,
}: SignInPageProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="min-h-screen cc-canvas text-slate-900 flex flex-col">
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-10 lg:py-12 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch cc-view-enter">
          {/* Campus Visual Panel */}
          <div className="lg:col-span-6 lg:order-2 flex">
            <div className="group relative w-full h-52 sm:h-68 lg:h-auto lg:min-h-[580px] rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-900 shadow-[0_14px_38px_-12px_rgba(15,23,42,0.22),0_4px_12px_-2px_rgba(15,23,42,0.08)]">
              {!imageFailed ? (
                <img
                  src={campusQuadImg}
                  alt="Students walking across a sunlit brick and glass university campus courtyard surrounded by oak trees"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-8 text-center">
                  <GraduationCap className="w-12 h-12 text-indigo-300 mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">
                    CampusConnect Commons
                  </p>
                  <p className="text-sm text-slate-300 mt-1 max-w-xs">
                    Borrow essentials you forgot and lend spare items to classmates nearby.
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-indigo-950/10"
              />

              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 text-white">
                <p className="text-xs sm:text-sm font-medium text-indigo-200/90 tracking-tight">
                  Peer Item Sharing · Verified Contacts · Campus Pickup
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-semibold text-white">
                  Forgot a charger or calculator? Borrow from a student nearby.
                </p>
              </div>
            </div>
          </div>

          {/* Sign-In Content Column */}
          <div className="lg:col-span-6 lg:order-1 flex flex-col justify-center">
            <div className="w-full max-w-lg mx-auto lg:mx-0 cc-surface-elevated border rounded-2xl p-7 sm:p-10">
              {/* Brand Wordmark */}
              <div className="flex items-center gap-2.5 text-slate-900">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-[0_4px_12px_-2px_rgba(79,70,229,0.45)] ring-1 ring-indigo-500/20 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-display text-xl font-bold tracking-tight whitespace-nowrap text-slate-900">
                  CampusConnect
                </span>
              </div>

              <div className="mt-7">
                <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-slate-900 text-balance">
                  Your campus, your community.
                </h1>
                <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  Sign in with your college Google account ending with{' '}
                  <span className="font-medium text-slate-900">@jdcoem.ac.in</span> or{' '}
                  <span className="font-medium text-slate-900">.jdcoem.in</span> to share spare
                  items, borrow essentials, and connect with classmates.
                </p>
              </div>

              {/* First-time orientation overview */}
              <dl className="mt-6 pt-5 border-t border-slate-100 space-y-3 text-sm">
                <div className="flex items-baseline gap-2.5">
                  <dt className="font-semibold text-slate-900 shrink-0">Lend &amp; Borrow</dt>
                  <dd className="text-slate-600">
                    Share spare chargers, calculators, or lab gear and post campus requests.
                  </dd>
                </div>
                <div className="flex items-baseline gap-2.5">
                  <dt className="font-semibold text-slate-900 shrink-0">Permanent Sale</dt>
                  <dd className="text-slate-600">
                    List items at a fixed price and pay with backend-verified campus receipts.
                  </dd>
                </div>
                <div className="flex items-baseline gap-2.5">
                  <dt className="font-semibold text-slate-900 shrink-0">Verified Trust</dt>
                  <dd className="text-slate-600">
                    Both students confirm fulfillment before unlocking public exchange ratings.
                  </dd>
                </div>
              </dl>

              {!isConfigured && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-amber-200/90 bg-amber-50/90 p-4 text-sm text-amber-950 shadow-[0_1px_2px_rgba(180,83,9,0.05)] cc-banner-enter"
                >
                  <div className="flex items-start gap-3">
                    <Info
                      className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-amber-950">
                        Google Sign-In needs Firebase configuration
                      </p>
                      <p className="mt-1 text-amber-900 leading-relaxed">
                        Add your Firebase project settings to{' '}
                        <code className="font-mono text-xs bg-amber-100/90 px-1.5 py-0.5 rounded">
                          firebase-applet-config.json
                        </code>{' '}
                        and enable the Google provider in Firebase Authentication.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className={`mt-6 rounded-xl border p-4 text-sm shadow-[0_1px_2px_rgba(15,23,42,0.04)] cc-banner-enter ${
                    error.isCancellation
                      ? 'border-slate-200/90 bg-slate-50/90 text-slate-800'
                      : 'border-rose-200/90 bg-rose-50/90 text-rose-900'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        error.isCancellation ? 'text-slate-600' : 'text-rose-600'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold">{error.title}</p>
                      <p className="mt-1 leading-relaxed opacity-90">{error.message}</p>
                    </div>
                    <button
                      type="button"
                      onClick={onDismissError}
                      aria-label="Dismiss message"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 transition-colors duration-150 cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onSignIn}
                  disabled={signingIn || !isConfigured}
                  aria-busy={signingIn}
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl border border-slate-300/90 bg-white text-slate-900 font-medium text-[15px] shadow-[0_1px_2px_rgba(15,23,42,0.05),0_2px_6px_-1px_rgba(15,23,42,0.04)] flex items-center justify-center gap-3 hover:bg-slate-50/90 hover:border-indigo-300 hover:shadow-[0_6px_16px_-4px_rgba(79,70,229,0.16),0_2px_4px_-1px_rgba(15,23,42,0.05)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 cursor-pointer"
                >
                  {signingIn ? (
                    <>
                      <Loader2
                        className="w-5 h-5 text-indigo-600 animate-spin shrink-0"
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">Signing in with Google...</span>
                    </>
                  ) : (
                    <>
                      <GoogleLogo className="w-5 h-5 shrink-0" />
                      <span className="whitespace-nowrap">Continue with JDCOEM Google</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed">
                <ShieldCheck
                  className="w-4 h-4 text-indigo-500/80 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  Restricted to verified{' '}
                  <span className="font-medium text-slate-700">@jdcoem.ac.in</span> /{' '}
                  <span className="font-medium text-slate-700">.jdcoem.in</span> student Google
                  accounts. CampusConnect never stores your Google password.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
