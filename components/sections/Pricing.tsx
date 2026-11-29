'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { track } from '@vercel/analytics';
import { LIMITS, isFoundingAvailable, getFoundingSpotsLeft } from '@/lib/pricing.config';
import { computeCart, type CartInput, type PlanId, type CartResult } from '@/lib/pricing';
import { Reveal } from '@/components/ui/Reveal';
import { BranchStepper } from '@/components/cart/BranchStepper';
import { PlanPicker } from '@/components/cart/PlanPicker';
import { CycleToggle } from '@/components/cart/CycleToggle';
import { AddOns } from '@/components/cart/AddOns';
import { Extras } from '@/components/cart/Extras';
import { Summary } from '@/components/cart/Summary';
import { CheckoutModal } from '@/components/cart/CheckoutModal';

function getDefaultCart(): CartInput {
  return {
    branches: ['retain'],
    cycle: 'monthly',
    founding: false,
    discoverCount: 0,
    studioInterest: false,
    extras: { doctors: 0, staff: 0, storagePacks: 0 },
  };
}

function loadCartFromSession(): CartInput {
  if (typeof window === 'undefined') return getDefaultCart();
  try {
    const raw = sessionStorage.getItem('svo-cart');
    if (!raw) return getDefaultCart();
    return JSON.parse(raw) as CartInput;
  } catch {
    return getDefaultCart();
  }
}

function saveCartToSession(cart: CartInput) {
  if (typeof window === 'undefined') return;
  try {
    // Only non-personal data
    sessionStorage.setItem('svo-cart', JSON.stringify(cart));
  } catch {
    /* ignore */
  }
}

function loadCartFromURL(): Partial<CartInput> | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  if (!params.has('b') && !params.has('p')) return null;
  try {
    const branchCount = parseInt(params.get('b') || '1', 10);
    const planStr = params.get('p') || '';
    const planArr = planStr.split(',').slice(0, branchCount) as PlanId[];
    const cycle = (params.get('c') === 'yearly' ? 'yearly' : 'monthly') as CartInput['cycle'];
    const discoverCount = parseInt(params.get('d') || '0', 10);
    const branches: PlanId[] = Array.from(
      { length: Math.min(Math.max(branchCount, 1), LIMITS.maxBranches) },
      (_, i) => (planArr[i] === 'core' ? 'core' : 'retain')
    );
    return { branches, cycle, discoverCount };
  } catch {
    return null;
  }
}

export function PricingSection() {
  const reducedMotion = useReducedMotion();
  const foundingAvailable = isFoundingAvailable();
  const spotsLeft = getFoundingSpotsLeft();

  const [cart, setCart] = useState<CartInput>(getDefaultCart);
  const [result, setResult] = useState<CartResult>(() =>
    computeCart(getDefaultCart(), foundingAvailable)
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Hydrate from URL/session on mount
  useEffect(() => {
    const fromURL = loadCartFromURL();
    const fromSession = loadCartFromSession();
    const initial = fromURL
      ? { ...fromSession, ...fromURL }
      : fromSession;
    setCart(initial);
    setResult(computeCart(initial, foundingAvailable));
    setMounted(true);
  }, [foundingAvailable]);

  // Sync computed result, sessionStorage, and URL after cart changes
  useEffect(() => {
    if (!mounted) return;
    setResult(computeCart(cart, foundingAvailable));
    saveCartToSession(cart);
    const params = new URLSearchParams();
    params.set('b', String(cart.branches.length));
    params.set('p', cart.branches.join(','));
    params.set('c', cart.cycle);
    if (cart.discoverCount > 0) params.set('d', String(cart.discoverCount));
    window.history.replaceState(null, '', `?${params.toString()}`);
  }, [cart, mounted, foundingAvailable]);

  const updateCart = useCallback((patch: Partial<CartInput>) => {
    setCart((prev) => {
      const next = { ...prev, ...patch };
      // Keep discoverCount within bounds
      if (next.discoverCount > next.branches.length) {
        next.discoverCount = next.branches.length;
      }
      return next;
    });
  }, []);

  const handleBranchCount = useCallback(
    (count: number) => {
      const current = cart.branches;
      let next: PlanId[];
      if (count > current.length) {
        next = [
          ...current,
          ...Array(count - current.length).fill('retain') as PlanId[],
        ];
      } else {
        next = current.slice(0, count);
      }
      track('plan_selected', { branches: count });
      updateCart({ branches: next });
    },
    [cart.branches, updateCart]
  );

  const handlePlanSelect = useCallback(
    (idx: number, plan: PlanId) => {
      const next = [...cart.branches];
      next[idx] = plan;
      track('plan_selected', { plan, branch: idx + 1 });
      updateCart({ branches: next });
    },
    [cart.branches, updateCart]
  );

  const handleApplyAllRetain = useCallback(() => {
    updateCart({ branches: cart.branches.map(() => 'retain') });
  }, [cart.branches, updateCart]);

  const handleCycle = useCallback(
    (cycle: CartInput['cycle']) => {
      track('cycle_toggled', { cycle });
      updateCart({ cycle });
    },
    [updateCart]
  );

  const handleDiscoverChange = useCallback(
    (discoverCount: number) => {
      track('addon_toggled', { addon: 'discover', count: discoverCount });
      updateCart({ discoverCount });
    },
    [updateCart]
  );

  const handleStudio = useCallback(
    (studioInterest: boolean) => {
      track('addon_toggled', { addon: 'studio', interested: studioInterest });
      updateCart({ studioInterest });
    },
    [updateCart]
  );

  const handleExtras = useCallback(
    (extras: CartInput['extras']) => {
      updateCart({ extras });
    },
    [updateCart]
  );

  const handleCheckout = useCallback(() => {
    track('checkout_opened');
    setModalOpen(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="pricing" className="scroll-mt-24 py-16 sm:py-24 lg:py-28 2xl:py-36">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
              Build your plan
            </h2>
            <p className="mt-3 text-base text-[var(--ink-2)] sm:text-lg 2xl:text-xl">
              Pick your plan, add what you need, and see your price instantly.
              No surprises: GST is shown upfront.
            </p>
          </div>
        </Reveal>

        {/* Founding offer banner */}
        {foundingAvailable && (
          <Reveal delay={0.06}>
            <div className="mt-6 rounded-2xl border border-[var(--offer)]/20 bg-[var(--offer-soft)] px-5 py-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
              <div>
                <p className="text-sm font-bold text-[var(--offer)]">
                  Founding clinic offer — {spotsLeft} of {LIMITS.maxBranches} spots left
                </p>
                <p className="mt-0.5 text-xs text-[var(--offer)]/80">
                  First 10 clinics get a lower price on branch 1, locked for 12 months. Spots are confirmed when we reply.
                </p>
              </div>
              <button
                type="button"
                className={`mt-3 sm:mt-0 inline-flex shrink-0 min-h-[40px] items-center rounded-xl border border-[var(--offer)]/30 bg-white px-4 py-2 text-sm font-semibold text-[var(--offer)] hover:bg-[var(--offer-soft)] cursor-pointer transition-colors ${
                  cart.founding
                    ? 'bg-[var(--offer-soft)] ring-2 ring-[var(--offer)]'
                    : ''
                }`}
                onClick={() => updateCart({ founding: !cart.founding })}
                aria-pressed={cart.founding}
              >
                {cart.founding ? '✓ Founding offer applied' : 'Apply founding offer'}
              </button>
            </div>
          </Reveal>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-12 2xl:grid-cols-[1fr_420px] 2xl:gap-12">
          {/* Steps column */}
          <div className="space-y-8 lg:col-span-7 xl:col-span-8 2xl:col-span-1">
            <Reveal>
              <BranchStepper
                count={cart.branches.length}
                onChange={handleBranchCount}
              />
            </Reveal>

            <Reveal delay={0.04}>
              <div className="border-t border-[var(--line)] pt-8">
                <PlanPicker
                  branches={cart.branches}
                  foundingApplied={result.offerApplied}
                  onSelectPlan={handlePlanSelect}
                  onApplyAllRetain={handleApplyAllRetain}
                />
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="border-t border-[var(--line)] pt-8">
                <CycleToggle cycle={cart.cycle} onChange={handleCycle} />
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="border-t border-[var(--line)] pt-8">
                <AddOns
                  maxWebsites={cart.branches.length}
                  discoverCount={cart.discoverCount}
                  onDiscoverChange={handleDiscoverChange}
                  studioInterest={cart.studioInterest}
                  onStudioChange={handleStudio}
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="border-t border-[var(--line)] pt-8">
                <Extras extras={cart.extras} onChange={handleExtras} />
              </div>
            </Reveal>
          </div>

          {/* Summary sticky panel */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 xl:col-span-4 2xl:col-span-1"
          >
            <Summary
              result={result}
              foundingAvailable={foundingAvailable}
              cycle={cart.cycle}
              onCheckout={handleCheckout}
              spotsLeft={spotsLeft}
            />
          </motion.div>
        </div>

        {cart.branches.length >= LIMITS.maxBranches && (
          <p className="mt-6 text-sm font-medium text-[var(--muted)]">
            10+ branches?{' '}
            <a href="#contact" className="text-[var(--primary)] underline underline-offset-4 hover:text-[var(--primary-hover)]">
              Talk to us for a custom price.
            </a>
          </p>
        )}
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--line)] bg-white/90 backdrop-blur-md px-4 py-3 safe-area-pb lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[var(--muted)]">
              {cart.cycle === 'yearly' ? 'Per year (incl. GST)' : 'Per month (incl. GST)'}
            </p>
            <p className="tabular-nums text-lg font-extrabold text-[var(--ink)]">
              {result.recurringTotal.toLocaleString('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCheckout}
            className="inline-flex min-h-[48px] items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-6 py-3 text-base font-semibold text-white shadow-[0_6px_18px_rgba(10,127,114,0.22)] active:translate-y-px cursor-pointer"
          >
            Send my plan
          </button>
        </div>
      </div>

      <CheckoutModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        cart={cart}
        result={result}
        foundingAvailable={foundingAvailable}
      />
    </section>
  );
}
