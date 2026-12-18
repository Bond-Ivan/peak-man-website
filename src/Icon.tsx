import { paths } from "./data";
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d={paths[name]}
        {...(name === "tg" ? { fill: "currentColor", stroke: "none" } : {})}
      />
    </svg>
  );
}
