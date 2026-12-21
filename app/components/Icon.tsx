import type { SVGProps } from "react";
export default function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: "arrow" | "whatsapp" | "instagram" | "pin" | "check" | "menu" | "close" | "clock" | "tag" | "bag" }) {
  const paths = {
    arrow: <path d="M4 12h15M13 5l7 7-7 7" />,
    instagram: <><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="17.7" cy="6.3" r="1.2" fill="currentColor" stroke="none" /></>,
    whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 21l1.6-5A8.5 8.5 0 1 1 20.5 11.7Z" /><path d="M8 7.5c.2 4.1 2.6 6.5 6.5 7.5l1.5-2-2.5-1-1 1c-1.6-.8-2.5-1.7-3.2-3.3l1-1L9.5 6.5Z" /></>,
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    tag: <><path d="M20 4h-7L4 13a2 2 0 0 0 0 2.8l4.2 4.2a2 2 0 0 0 2.8 0l9-9V4Z" /><circle cx="16" cy="8" r="1" /></>,
    bag: <path d="M4 9h16l1 11H3L4 9Zm5 0V7a3 3 0 0 1 6 0v2m-11.5 5h17" />,
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
