import { useId } from "react";
import { icons, type IconName } from "./icons";
import "./Icon.css";

type IconProps = {
  name: IconName;
  size?: number;
  label?: string;
};

function paint(svg: string, uid: string) {
  return svg
    .replace(/stroke="black"/g, 'stroke="currentColor"')
    .replace(/url\(#([^)]+)\)/g, `url(#${uid}-$1)`)
    .replace(/\bid="([^"]+)"/g, `id="${uid}-$1"`)
    .replace(/<svg\b([^>]*)>/, (_, attrs: string) => {
      return `<svg${attrs.replace(/\s(?:width|height)="[^"]*"/g, "")}>`;
    });
}

export function Icon({ name, size = 14, label }: IconProps) {
  const uid = useId().replace(/:/g, "");
  const svg = paint(icons[name], uid);

  return (
    <span
      className="icon"
      style={{ width: size, height: size }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export type { IconName };
