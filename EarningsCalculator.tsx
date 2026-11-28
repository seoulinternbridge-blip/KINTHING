"use client";

import { useState } from "react";
import { won } from "@/lib/data";

const FEE = 0.1;

export function EarningsCalculator() {
  const [price, setPrice] = useState(15000);
  const [seats, setSeats] = useState(20);
  const gross = price * seats;

  return (
    <div className="flex flex-wrap items-center gap-9 rounded-[36px] bg-lilac p-7 md:p-11">
      <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5.5">
        <h2 className="font-display text-4xl leading-[1.05] font-normal md:text-[46px]">
          How much can <span className="text-kin">you earn?</span>
        </h2>
        <p className="text-base leading-normal">Set a price and a number of seats — see what you take home if every seat sells.</p>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-extrabold">
            <label htmlFor="calcPrice">Ticket price</label>
            <span>{price ? won(price) : "Free"}</span>
          </div>
          <input id="calcPrice" type="range" min={0} max={100000} step={1000} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="min-h-8 w-full accent-ink" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-extrabold">
            <label htmlFor="calcSeats">Seats</label>
            <span>{seats}</span>
          </div>
          <input id="calcSeats" type="range" min={1} max={60} step={1} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="min-h-8 w-full accent-ink" />
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3 rounded-[28px] bg-ink p-8 text-white" aria-live="polite">
        <div className="flex justify-between text-lilac-soft"><span>Ticket sales</span><span>{won(gross)}</span></div>
        <div className="flex justify-between text-lilac-soft"><span>KINTHING fee (max 10%)</span><span>− {won(gross * FEE)}</span></div>
        <div className="h-px bg-[#4e2e78]" />
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-lg font-extrabold">You earn</span>
          <span className="font-display text-[44px] text-lilac">{won(gross * (1 - FEE))}</span>
        </div>
        <p className="text-[13px] leading-normal text-lilac">Estimate before venue costs. Free events have no fee. Paid out after the event.</p>
      </div>
    </div>
  );
}
