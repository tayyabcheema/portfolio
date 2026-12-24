import Link from "next/link";

// next hooks
import { usePathname } from "next/navigation";
// framer motion
import { motion } from "framer-motion";

const Links = [
  { path: "/", name: "Home" },
  { path: "/projects", name: "Work" },
  { path: "/contact", name: "Contact" },
];

const Nav = ({
  containerStyles = "",
  linkStyles = "",
  underlineStyles = "",
}) => {
  const path = usePathname();

  return (
    <nav aria-label="Main navigation" className={containerStyles}>
      {Links.map((link) => {
        const isActive = link.path === path;
        return (
          <Link
            className={`${linkStyles} ${isActive ? "text-foreground" : ""}`}
            href={link.path}
            key={link.path}
            aria-current={isActive ? "page" : undefined}
          >
            {isActive && underlineStyles && (
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ type: "tween", duration: 0.2 }}
                layoutId="underline"
                className={underlineStyles}
              />
            )}
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
