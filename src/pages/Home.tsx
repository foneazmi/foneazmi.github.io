import { memo, useCallback, useState } from "react";
import { useMe } from "@/context/MeContext";
import {
  IconGitHub,
  IconLinkedIn,
  IconTelegram,
  IconWhatsapp,
  IconEmail,
} from "@/components/common/Icons";
import { MapPin } from "lucide-react";
import { Marquee } from "@/components/common/Marquee";
import type { Contact } from "@/types";

// Helper for conditional icon rendering
const SocialIcon = memo(
  ({ type, className }: { type: Contact["type"]; className?: string }) => {
    switch (type) {
      case "gh":
        return <IconGitHub className={className} />;
      case "li":
        return <IconLinkedIn className={className} />;
      case "tg":
        return <IconTelegram className={className} />;
      case "wa":
        return <IconWhatsapp className={className} />;
      case "email":
        return <IconEmail className={className} />;
      default:
        return null;
    }
  }
);

SocialIcon.displayName = "SocialIcon";

const getContactLabel = (type: Contact["type"]): string => {
  const labels: Record<Contact["type"], string> = {
    gh: "GitHub",
    li: "LinkedIn",
    tg: "Telegram",
    wa: "WhatsApp",
    email: "Email",
  };
  return labels[type];
};

const Home = memo(() => {
  const data = useMe();
  const [isWaving, setIsWaving] = useState(false);

  const triggerWave = useCallback(() => {
    setIsWaving(true);
    const timeoutId = setTimeout(() => setIsWaving(false), 2000);
    return () => clearTimeout(timeoutId);
  }, []);

  if (data.loading) {
    return (
      <div
        className="flex items-center justify-center min-h-[70vh]"
        role="status"
        aria-label="Loading profile"
      >
        <span aria-hidden="true" className="text-3xl">
          🙈 🙉 🙊
        </span>
      </div>
    );
  }

  // Offline-first: Show error only if we have no data at all
  // If API fails but we have cached data, show the cached data instead
  if (data.error && !data.name) {
    return (
      <div
        className="flex items-center justify-center min-h-[70vh]"
        role="alert"
        aria-label="Error loading profile"
      >
        <span aria-hidden="true" className="text-3xl">
          ☠️
        </span>
      </div>
    );
  }

  const enabledContacts = data.contacts.filter((c) => c.enable);

  // Split the name so the last name can take a different treatment
  const [firstName, ...restName] = data.name.split(" ");
  const lastName = restName.join(" ");

  return (
    <div className="pb-4">
      {/* Hero */}
      <section className="relative flex items-center min-h-[60vh] lg:min-h-[68vh]">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_auto] lg:gap-24 animate-fade-in">
          {/* Text */}
          <div className="space-y-8 text-center lg:text-left">
            <p className="eyebrow">
              <span className="text-accent">01</span> — hello, i am
            </p>

            <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl xl:text-[6.5rem]">
              <span className="sr-only">{data.name}</span>
              <span aria-hidden="true" className="block text-paper">
                {firstName}
              </span>
              {lastName ? (
                <span
                  aria-hidden="true"
                  className="block font-serif font-normal italic text-accent"
                >
                  {lastName}
                </span>
              ) : null}
            </h1>

            <p className="font-mono text-xs uppercase tracking-[0.35em] text-zinc-400 sm:text-sm">
              {data.job}
            </p>

            <p className="mx-auto max-w-xl text-base leading-relaxed text-balance text-zinc-400 lg:mx-0">
              {data.description}
            </p>

            <div className="flex justify-center lg:justify-start">
              <div className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Remote / Worldwide
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="flex justify-center lg:justify-end">
            <div
              className="relative shrink-0 cursor-pointer select-none group"
              onClick={triggerWave}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerWave();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Photo of ${data.name}. Click to wave!`}
            >
              {/* Offset frame */}
              <div
                className="absolute -inset-3 rotate-3 rounded-[2.2rem] border border-accent/25 transition-transform duration-500 group-hover:rotate-6"
                aria-hidden="true"
              />
              <img
                src={data.photo}
                srcSet={`${data.photo}&s=160 1x, ${data.photo}&s=320 2x, ${data.photo}&s=480 3x`}
                alt={data.name}
                className="relative h-44 w-44 rounded-[2rem] object-cover ring-1 ring-white/15 grayscale transition-all duration-500 group-hover:grayscale-0 sm:h-60 sm:w-60 lg:h-72 lg:w-72"
                loading="eager"
              />
              <div className="absolute -bottom-3 -right-3 z-10 flex h-12 w-12 rotate-6 items-center justify-center rounded-2xl bg-accent text-2xl shadow-lg transition-transform duration-500 group-hover:rotate-0">
                <span
                  className={`wave-on-group-hover ${isWaving ? "animate-wave" : ""}`}
                  aria-hidden="true"
                >
                  👋
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills ticker */}
      <div className="py-14 lg:py-20">
        <Marquee skills={data.skills} />
      </div>

      {/* Contact */}
      <section className="pb-10">
        <div className="flex items-center gap-4 animate-fade-in">
          <h2 className="eyebrow">Contact</h2>
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {enabledContacts.map((contact, idx) => (
            <a
              key={`${contact.type}-${idx}`}
              href={contact.link}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-center gap-2.5 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm text-zinc-300 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink"
            >
              <SocialIcon
                type={contact.type}
                className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-ink"
              />
              <span>{getContactLabel(contact.type)}</span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
});

Home.displayName = "Home";

export default Home;
