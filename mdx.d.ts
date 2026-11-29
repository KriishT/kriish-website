declare module "*.mdx" {
  import type { ComponentType } from "react";
  const Content: ComponentType;
  export default Content;
  export const frontmatter: {
    title: string;
    summary: string;
    role: string;
    when?: string;
    team?: string;
    stack: string[];
    links: { label: string; href: string }[];
  };
}
