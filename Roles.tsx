import Link from "next/link";
import { roles } from "@/lib/data";
import { BulbIcon, HouseIcon, PeopleIcon } from "./Icons";

const TONES = {
  kin: { box: "bg-kin text-white", text: "text-soft", stroke: "#ffffff" },
  lilac: { box: "bg-lilac text-ink", text: "text-ink", stroke: "#2a1145" },
  ink: { box: "bg-ink text-white", text: "text-soft", stroke: "#c9b3f2" },
} as const;

export default function Roles() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {roles.map((r) => {
        const t = TONES[r.tone];
        const Icon = r.id === "creator" ? BulbIcon : r.id === "member" ? PeopleIcon : HouseIcon;
        return (
          <div key={r.id} className="flex flex-col gap-3.5">
            <div className={`lift flex flex-col gap-3.5 rounded-[26px] px-6 py-5 ${t.box}`}>
              <Icon size={44} stroke={t.stroke} />
              <p className={`text-[17px] leading-relaxed ${t.text}`}>{r.text}</p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-extrabold">{r.name}</span>
              <Link href={r.href} className="rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-extrabold text-white hover:bg-kin">
                {r.cta}
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
