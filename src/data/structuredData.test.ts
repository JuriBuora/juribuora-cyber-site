import { describe, expect, it } from "vitest";
import { structuredData, structuredDataTag } from "../../scripts/structured-data";

const page = { url: "https://juribuora.com/x/", title: "A title", description: "A description" };

describe("structured data", () => {
  it("describes the person on About and the date on a post, and stays silent elsewhere", () => {
    expect(structuredData({ ...page, routePath: "/about" })).toMatchObject({ "@type": "ProfilePage", mainEntity: { name: "Juri Buora" } });
    expect(structuredData({ ...page, routePath: "/blog/1", published: "2026-01-02" })).toMatchObject({ "@type": "BlogPosting", datePublished: "2026-01-02", headline: "A title" });
    expect(structuredData({ ...page, routePath: "/labs/1", published: "2026-01-02" })).toMatchObject({ "@type": "Article" });
    expect(structuredData({ ...page, routePath: "/workstation" })).toBeUndefined();
    expect(structuredDataTag(undefined)).toBe("");
  });

  it("cannot be closed early by a title, and carries no email address", () => {
    const tag = structuredDataTag(structuredData({ ...page, routePath: "/blog/1", published: "2026-01-02", title: "</script><b>" }));
    expect(tag.match(/<\/script>/g)).toHaveLength(1);
    const json = tag.slice(tag.indexOf(">") + 1, tag.indexOf("</script>"));
    expect(JSON.parse(json).headline).toBe("</script><b>");
    expect(structuredDataTag(structuredData({ ...page, routePath: "/" }))).not.toContain("@gmail");
  });
});
