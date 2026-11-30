import { useId } from "react";

interface LogoProps {
  className?: string;
}

export default function LogoMark({ className = "h-8 w-8" }: LogoProps) {
  const id = useId();
  const gradF = `${id}-f`;
  const gradA = `${id}-a`;

  return (
    <svg
      viewBox="40.03 34.05 48.52 48.53"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradF}
          gradientUnits="userSpaceOnUse"
          x1="40.034"
          y1="0"
          x2="88.545"
          y2="0"
        >
          <stop offset="0" stopColor="#3d7fb3" />
          <stop offset="1" stopColor="#1b3f56" />
        </linearGradient>
        <linearGradient
          id={gradA}
          gradientUnits="userSpaceOnUse"
          x1="54.187"
          y1="0"
          x2="88.554"
          y2="0"
        >
          <stop offset="0" stopColor="#3d7fb3" />
          <stop offset="1" stopColor="#1b3f56" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradF})`}
        d="M 40.035156 34.054688 L 88.546875 34.054688 L 88.546875 40.121094 L 40.035156 40.121094 Z M 40.035156 40.121094 L 46.09375 40.121094 L 46.09375 82.574219 L 40.035156 82.574219 Z M 40.035156 40.121094 "
      />
      <path
        fill={`url(#${gradA})`}
        d="M 54.1875 48.214844 L 88.554688 48.214844 L 88.554688 54.269531 L 54.1875 54.269531 Z M 83.710938 54.269531 L 88.554688 54.269531 L 88.554688 62.367188 L 83.710938 62.367188 Z M 54.1875 62.367188 L 88.554688 62.367188 L 88.554688 65.527344 L 54.1875 65.527344 Z M 54.1875 65.527344 L 88.546875 65.527344 L 88.546875 68.425781 L 54.1875 68.425781 Z M 82.476562 68.425781 L 88.546875 68.425781 L 88.546875 76.507812 L 82.476562 76.507812 Z M 54.1875 68.425781 L 60.242188 68.425781 L 60.242188 76.507812 L 54.1875 76.507812 Z M 54.1875 76.507812 L 88.546875 76.507812 L 88.546875 82.574219 L 54.1875 82.574219 Z M 54.1875 76.507812 "
      />
    </svg>
  );
}
