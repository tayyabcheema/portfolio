"use client";

import { RiLinkedinFill, RiGithubFill, RiMailFill } from "react-icons/ri";
import Link from "next/link";
import { profile } from "@/lib/data";

const icons = [
  {
    path: profile.linkedin,
    label: "LinkedIn",
    icon: <RiLinkedinFill />,
    external: true,
  },
  {
    path: profile.github,
    label: "GitHub",
    icon: <RiGithubFill />,
    external: true,
  },
  {
    path: `mailto:${profile.email}`,
    label: "Email",
    icon: <RiMailFill />,
    external: false,
  },
];

const Socials = ({ containerStyles = "", iconsStyles = "" }) => {
  return (
    <ul className={containerStyles}>
      {icons.map((item) => (
        <li key={item.label}>
          <Link
            href={item.path}
            aria-label={item.label}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${iconsStyles}`}
          >
            <span aria-hidden="true">{item.icon}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Socials;
