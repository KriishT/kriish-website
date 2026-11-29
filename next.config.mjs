import createMDX from "@next/mdx";
import frontmatter from "remark-frontmatter";
import metadata from "remark-mdx-frontmatter";

export default createMDX({
  options: { remarkPlugins: [frontmatter, metadata] },
})({
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/tangent-demo.mp4",
        destination: "/media/tangent/demo.mp4",
        permanent: false,
      },
    ];
  },
});
