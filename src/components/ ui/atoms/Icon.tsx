import { component$ } from "@builder.io/qwik";
import LinkedinIcon from "~/assets/linkedin.svg?jsx";
import YoutubeIcon from "~/assets/youtube.svg?jsx";
import Github from "~/assets/github.svg?jsx";

const iconsCmp = {
  linkedin: LinkedinIcon,
  youtube: YoutubeIcon,
  github: Github,
} as const;
type IconName = keyof typeof iconsCmp;

interface IconProps {
  name: IconName;
  width?: number;
  height?: number;
  class?: string;
}

export const Icon = component$(
  ({ name, width = 24, height = 24, class: className = "" }: IconProps) => {
    // Los SVG se sirven automáticamente desde /public

    const IconSvg = iconsCmp[name];

    if (!IconSvg) {
      console.warn(`Icono "${name}" no encontrado`);
      return null;
    }

    return (
      <IconSvg
        width={width}
        height={height}
        class={`inline-block transition-colors duration-200 ${className}`}
        aria-hidden="true"
        focusable="false"
      />
    );
  },
);
