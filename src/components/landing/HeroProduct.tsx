'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const CG_AVATAR = 'linear-gradient(135deg, #2F6B4A, #173A29)';
const OD_AVATAR = 'linear-gradient(135deg, #6B5A2F, #3A3117)';

const arrive = (delay: number) => ({
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const ALERTS = [
  { account: '@cryptogems', keywords: ['$sol', '$pepe'], hit: '$sol' },
  { account: '@onchaindesk', keywords: ['"spot etf"', '$btc'], hit: '"spot etf"' },
];

function Hit({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-primary rounded-[4px] box-decoration-clone px-1 font-medium text-[#06110A]">
      {children}
    </mark>
  );
}

const POSTS = [
  {
    initials: 'CG',
    avatar: CG_AVATAR,
    handle: '@CryptoGems',
    time: '09:41:07',
    text: (
      <>
        Rotating into <Hit>$SOL</Hit> perps this week. Ecosystem volume is back, watch the breakout.
      </>
    ),
  },
  {
    initials: 'OD',
    avatar: OD_AVATAR,
    handle: '@OnChainDesk',
    time: '09:41:52',
    text: '@someone yes, we covered that yesterday.',
    skipped: 'Skipped, reply',
  },
  {
    initials: 'OD',
    avatar: OD_AVATAR,
    handle: '@OnChainDesk',
    time: '09:43:10',
    text: (
      <>
        Fresh inflows into the <Hit>spot ETF</Hit> complex this morning. Highest since June.
      </>
    ),
  },
];

function Bullish() {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className="bg-primary size-[9px] rounded-full" />
      bullish
    </span>
  );
}

/** Follows the message format of formatTelegramMessage. */
function Phone({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        'rounded-[46px] border border-white/[0.18] bg-[#050807] p-[9px] shadow-[0_30px_80px_rgba(0,0,0,0.65)]',
        className
      )}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[36px] bg-[#173A29]">
        <div className="bg-surface-2 flex items-center justify-between px-6 pt-[14px] text-[14px] leading-5 font-semibold">
          09:41
          <span aria-hidden className="h-[24px] w-[76px] rounded-full bg-[#050807]" />
          <span
            aria-hidden
            className="h-[12px] w-[24px] rounded-[4px] border-[1.5px] border-current"
          />
        </div>
        <div className="bg-surface-2 flex items-center gap-3 px-4 py-3">
          <span
            aria-hidden
            className="font-display bg-primary grid size-[38px] place-items-center rounded-full text-[18px] font-semibold text-[#06110A]"
          >
            C
          </span>
          <div className="leading-[19px]">
            <p className="text-[15px] font-semibold">CryptoSentry</p>
            <p className="text-ink-muted text-[13px]">bot</p>
          </div>
        </div>
        <div className="flex-1 p-[11px]">
          <motion.div
            {...arrive(1.5)}
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            className="rounded-[16px] rounded-bl-[4px] bg-[#EAF0EC] px-[14px] py-3 text-[14px] leading-[20px] text-[#0E1412]"
          >
            <p className="font-semibold">@CryptoGems</p>
            <p>
              Rotating into <Hit>$SOL</Hit> perps this week. Ecosystem volume is back, watch the
              breakout.
            </p>
            <p className="mt-3">Keywords: $sol</p>
            <p>
              <Bullish />
            </p>
            <p>Rotation into SOL, expects a breakout</p>
            <p className="mt-2 flex justify-between">
              <span className="text-[#1b6fae]">Open on X</span>
              <span className="text-[12px] text-[#4B5A53]">09:41</span>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/** The dashboard and the phone, showing one post go from the alert to Telegram. */
export default function HeroProduct() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto h-[790px] w-full max-w-[640px] sm:h-[680px] lg:[zoom:0.78] xl:[zoom:1]">
      <div className="bg-surface absolute inset-x-0 top-0 rounded-2xl border border-white/[0.12] p-2 text-[14px] leading-5 shadow-[0_30px_80px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.05)] sm:right-10 sm:-bottom-4">
        <p className="px-3 py-3 font-medium">Your alerts</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {ALERTS.map((alert) => (
            <li
              key={alert.account}
              className="bg-surface-2 rounded-lg border border-white/[0.06] p-3"
            >
              <div className="flex justify-between">
                <span className="font-medium">{alert.account}</span>
                <span className="text-ink-muted">Active</span>
              </div>
              <div className="mt-3 flex gap-2 font-mono text-[13px] leading-6">
                {alert.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className={cn(
                      'rounded-md border px-2',
                      keyword === alert.hit
                        ? 'bg-primary border-transparent text-[#06110A]'
                        : 'border-white/[0.12]'
                    )}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <p className="px-3 pt-5 font-medium">Live feed</p>
        <ol className="px-3">
          {POSTS.map((post, i) => (
            <motion.li
              key={post.time}
              {...arrive(0.7 + i * 0.15)}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              className={cn(
                'grid grid-cols-[34px_1fr] gap-3 border-b border-white/[0.08] py-4 last:border-0 sm:pr-[226px]',
                i > 0 && 'hidden sm:grid'
              )}
            >
              <span
                aria-hidden
                style={{ background: post.avatar }}
                className={cn(
                  'grid size-[34px] place-items-center rounded-full text-[12px] font-semibold',
                  post.skipped && 'opacity-50'
                )}
              >
                {post.initials}
              </span>
              <div>
                <p className="whitespace-nowrap">
                  <span className={cn('font-medium', post.skipped && 'text-ink-muted')}>
                    {post.handle}
                  </span>{' '}
                  <span className="text-ink-muted font-mono text-[12px]">{post.time}</span>
                </p>
                <p className={cn('mt-0.5', post.skipped ? 'text-ink-muted' : 'text-ink-soft')}>
                  {post.text}
                </p>
                <p className="mt-1.5">
                  {post.skipped ? (
                    <span className="text-ink-muted">{post.skipped}</span>
                  ) : (
                    <Bullish />
                  )}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
      <Phone className="absolute top-[414px] left-1/2 h-[600px] w-[280px] -translate-x-1/2 sm:top-[172px] sm:right-0 sm:left-auto sm:translate-x-0" />
    </div>
  );
}
