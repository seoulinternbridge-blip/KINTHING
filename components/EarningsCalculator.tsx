"use client";

import Link from "next/link";
import { useState } from "react";

const won = (n: number) => "₩" + Math.round(n).toLocaleString("en-US");
/** Highest ticket fee in the 5–10% range, so the estimate stays conservative. */
const FEE = 0.1;

export default function EarningsCalculator() {
  const [price, setPrice] = useState(15000);
  const [seats, setSeats] = useState(20);
  const gross = price * seats;

  return (
    <div className="flex flex-wrap items-center gap-9 rounded-[36px] bg-lilac p-7 sm:p-11">
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
        <h2 className="font-display text-4xl leading-none sm:text-[46px]">
          How much can <span className="text-kin">you earn?</span>
        </h2>
        <p className="leading-relaxed">Set a price and a number of seats — see what you take home if every seat sells.</p>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-extrabold">
            <label htmlFor="calc-price">Ticket price</label>
            <span>{price ? won(price) : "Free"}</span>
          </div>
          <input id="calc-price" type="range" min={0} max={100000} step={1000} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-ink" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-extrabold">
            <label htmlFor="calc-seats">Seats</label>
            <span>{seats}</span>
          </div>
          <input id="calc-seats" type="range" min={1} max={60} step={1} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="w-full accent-ink" />
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3 rounded-[28px] bg-ink p-8 text-white" aria-live="polite">
        <div className="flex justify-between text-soft">
          <span>Ticket sales</span>
          <span>{won(gross)}</span>
        </div>
        <div className="flex justify-between text-soft">
          <span>KINTHING fee (max 10%)</span>
          <span>− {won(gross * FEE)}</span>
        </div>
        <div className="h-px bg-[#4e2e78]" />
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-lg font-extrabold">You earn</span>
          <span className="font-display text-4xl text-lilac sm:text-[44px]">{won(gross * (1 - FEE))}</span>
        </div>
        <p className="text-[13px] leading-relaxed text-lilac">Estimate before venue costs. Free events have no fee. Paid out after the event.</p>
        <Link href="/create" className="btn mt-1 self-start bg-lilac text-ink hover:bg-white">
          Create a paid event →
        </Link>
      </div>
    </div>
  );
}
