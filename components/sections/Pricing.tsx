'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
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
  const foundingAvailable = isFoundingAvailable();
  const spotsLeft = getFoundingSpotsLeft();

  const [cart, setCart] = useState<CartInput>(getDefaultCart);
  const [result, setResult] = useState<CartResult>(() =>
    computeCart(getDefaultCart(), foundingAvailable)
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const fromURL = loadCartFromURL();
    const fromSession = loadCartFromSession();
    const initial = fromURL ? { ...fromSession, ...fromURL } : fromSession;
    setCart(initial);
    setResult(computeCart(initial, foundingAvailable));
    setMounted(true);
  }, [foundingAvailable]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setShowStickyBar(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!mounted) return;
    setResult(computeCart(cart, foundingAvailable));
    saveCartToSession(cart);
    const params = new URLSearchParams();
    params.set('b', String(cart.branches.length));
    params.set('p', cart.branches.join(','));
    params.set('c', cart.cycle);
    if (cart.discoverCount > 0) params.set('d', String(cart.discoverCount));
    const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }, [cart, mounted, foundingAvailable]);

  const updateCart = useCallback((patch: Partial<CartInput>) => {
    setCart((prev) => {
      const next = { ...prev, ...patch };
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
          ...(Array(count - current.length).fill('retain') as PlanId[]),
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

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="scroll-mt-20 border-t border-[var(--line)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">
              Transparent pricing · GST shown upfront
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--ink)] sm:text-4xl lg:text-[42px]">
              Build your{' '}
              <span className="text-[var(--primary)]">clinic plan.</span>
            </h2>
            <p className="mt-3 text-base text-[var(--ink-2)] sm:text-lg">
              Pick your plan, add what you need, and see your exact estimate
              instantly.
            </p>
          </div>
        </Reveal>

        {/* Founding offer banner */}
        {foundingAvailable && (
          <Reveal delay={0.05}>
            <div className="mt-6 rounded-[10px] border border-[var(--offer)]/30 bg-[var(--offer-soft)] px-5 py-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
              <div>
                <p className="text-sm font-bold text-[var(--offer)]">
                  Founding clinic offer —{' '}
                  <span className="font-mono-num">
                    {spotsLeft} of {LIMITS.maxBranches}
                  </span>{' '}
                  spots left
                </p>
                <p className="mt-0.5 text-xs text-[var(--offer)]/90">
                  First 10 clinics lock a lower price on Branch 1 for 12 months.
                  Spots are confirmed when we reply.
                </p>
              </div>
              <button
                type="button"
                className={`mt-3 sm:mt-0 inline-flex shrink-0 min-h-[40px] items-center rounded-[4px] border px-4 py-2 text-sm font-semibold cursor-pointer transition-colors ${
                  cart.founding
                    ? 'border-[var(--offer)] bg-[var(--offer)] text-white'
                    : 'border-[var(--offer)]/45 bg-[var(--surface)] text-[var(--offer)] hover:bg-[var(--surface-muted)]'
                }`}
                onClick={() => updateCart({ founding: !cart.founding })}
                aria-pressed={cart.founding}
              >
                {cart.founding ? '✓ Founding offer applied' : 'Apply founding offer'}
              </button>
            </div>
          </Reveal>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Configurator */}
          <div className="space-y-6 lg:col-span-7">
            {/* Unified Practice & Billing Card */}
            <div className="divide-y divide-[var(--line)] rounded-[10px] border border-[var(--line)] bg-[var(--surface)]">
              <div className="p-5 sm:p-6">
                <BranchStepper
                  count={cart.branches.length}
                  onChange={handleBranchCount}
                />
              </div>
              <div className="p-5 sm:p-6">
                <CycleToggle cycle={cart.cycle} onChange={handleCycle} />
              </div>
            </div>

            {/* Plan per branch */}
            <PlanPicker
              branches={cart.branches}
              foundingApplied={result.offerApplied}
              onSelectPlan={handlePlanSelect}
              onApplyAllRetain={handleApplyAllRetain}
            />

            {/* Optional Add-ons */}
            <AddOns
              maxWebsites={cart.branches.length}
              discoverCount={cart.discoverCount}
              onDiscoverChange={handleDiscoverChange}
              studioInterest={cart.studioInterest}
              onStudioChange={handleStudio}
            />

            {/* Extra capacity */}
            <Extras extras={cart.extras} onChange={handleExtras} />
          </div>

          {/* Right Estimate Sheet */}
          <div className="lg:col-span-5">
            <Summary
              result={result}
              foundingAvailable={foundingAvailable}
              cycle={cart.cycle}
              onCheckout={handleCheckout}
              spotsLeft={spotsLeft}
            />
          </div>
        </div>

        {cart.branches.length >= LIMITS.maxBranches && (
          <p className="mt-6 text-sm font-medium text-[var(--muted)]">
            10+ branches?{' '}
            <a
              href="#contact"
              className="text-[var(--primary)] underline underline-offset-4 hover:text-[var(--primary-hover)]"
            >
              Talk to us for a custom price.
            </a>
          </p>
        )}
      </div>

      {/* Mobile sticky bottom bar (visible while #pricing is in view) */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-md px-4 py-3 shadow-[0_-6px_24px_rgba(14,30,39,0.08)] lg:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[var(--muted)]">
                {cart.cycle === 'yearly' ? 'Per year (incl. GST)' : 'Per month (incl. GST)'}
              </p>
              <p className="tabular-nums text-lg font-bold text-[var(--ink)]">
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
              className="inline-flex min-h-[44px] items-center rounded-[4px] bg-[var(--primary)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--primary-hover)] active:scale-[0.99] cursor-pointer"
            >
              Send my plan
            </button>
          </div>
        </div>
      )}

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
