"use client";

import { useState } from "react";
import { profile } from "@/lib/data";

// Shows the user's photo when `profile.photo` is set, otherwise a
// clean gradient monogram. Falls back to the monogram if the image fails.
export function Avatar() {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(profile.photo) && !failed;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px]">
      {/* Glow */}
      <div className="absolute -inset-4 rounded-[2rem] bg-accent-gradient opacity-20 blur-2xl" />
      {/* Frame */}
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-1.5">
        {showPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.photo}
            alt={profile.name}
            onError={() => setFailed(true)}
            className="h-full w-full rounded-[1.6rem] object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center rounded-[1.6rem] bg-[radial-gradient(circle_at_30%_20%,#1b1030,#0a0a0f)]">
            <span className="bg-accent-gradient bg-clip-text font-display text-7xl font-bold tracking-tight text-transparent sm:text-8xl">
              {profile.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
