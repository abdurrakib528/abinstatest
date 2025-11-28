import { boundary } from "@shopify/shopify-app-react-router/server";
import { useCallback, useEffect, useMemo, useState } from "react";
import { authenticate } from "../shopify.server";

const HERO_METRICS = [
  { label: "Active merchants", value: "2.1k" },
  { label: "Campaigns shipped", value: "320+" },
  { label: "Avg. time saved", value: "9h / week" },
  { label: "Conversion lift", value: "18%" },
];

const QUICK_ACTIONS = [
  {
    title: "Sync Instagram feed",
    detail: "Pull mocked media, captions, and metrics from the Graph API.",
    pill: "Last run 5m ago",
  },
  {
    title: "Map products to posts",
    detail: "Attach SKUs and variants so PDP sliders stay commerce-aware.",
    pill: "12 assets unmapped",
  },
  {
    title: "Schedule storefront blocks",
    detail: "Drop curated carousels into Online Store 2.0 sections.",
    pill: "3 placements live",
  },
];

const GUIDE_STEPS = [
  {
    title: "Connect Instagram",
    detail: "Secure OAuth keeps captions, imagery, and insights in sync.",
  },
  {
    title: "Align with Shopify",
    detail: "Match posts to products, bundles, or metafield powered sets.",
  },
  {
    title: "Publish + measure",
    detail: "Embed sliders on PDPs and monitor lift inside this workspace.",
  },
];

const RESOURCE_LINKS = [
  { label: "Experience overview", href: "#" },
  { label: "Integration checklist", href: "#" },
  { label: "Theme block snippet", href: "#" },
  { label: "Support desk", href: "#" },
];

const INSIGHT_CARDS = [
  {
    badge: "Insight",
    title: "Story-led PDPs convert 1.8x faster",
    body: "Merchants highlighting UGC above the fold see immediate add-to-cart lift.",
  },
  {
    badge: "Automation",
    title: "Auto-publish windows",
    body: "Schedule bursts around launches with confidence using mocked demand curves.",
  },
  {
    badge: "Workflow",
    title: "Creator approvals",
    body: "Track which partners still owe content and nudge them with templated emails.",
  },
];

const SLIDER_POSTS = [
  {
    id: "slide-1",
    image: "https://picsum.photos/seed/adminswiper1/800/800",
    caption: "Drop 02 color story — sunlit saffron, mineral grey, midnight teal.",
    likes: "2,431",
    comments: "184",
    date: "Nov 2, 2024",
  },
  {
    id: "slide-2",
    image: "https://picsum.photos/seed/adminswiper2/800/800",
    caption: "Weekend pop-up recap with limited-run ceramics and canvas totes.",
    likes: "1,972",
    comments: "96",
    date: "Oct 24, 2024",
  },
  {
    id: "slide-3",
    image: "https://picsum.photos/seed/adminswiper3/800/800",
    caption: "Studio desk views: packaging refresh sketches + palette tests.",
    likes: "3,108",
    comments: "211",
    date: "Oct 12, 2024",
  },
];

const SR_ONLY_STYLES = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function Index() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-cycle the dummy slider so the page feels alive in demos.
  useEffect(() => {
    const id = setInterval(
      () => setActiveSlide((prev) => (prev + 1) % SLIDER_POSTS.length),
      4500,
    );
    return () => clearInterval(id);
  }, []);

  const sliderAnnouncement = useMemo(() => {
    const current = SLIDER_POSTS[activeSlide];
    return `${current.caption} — posted ${current.date}`;
  }, [activeSlide]);

  const handleSlideChange = useCallback((directionOrIndex) => {
    setActiveSlide((prev) => {
      if (directionOrIndex === "prev") {
        return (prev - 1 + SLIDER_POSTS.length) % SLIDER_POSTS.length;
      }
      if (directionOrIndex === "next") {
        return (prev + 1) % SLIDER_POSTS.length;
      }
      if (typeof directionOrIndex === "number") {
        return directionOrIndex;
      }
      return prev;
    });
  }, []);

  return (
    <s-page>
      <s-block-stack gap="double" padding="double">
        <s-box
          padding="double"
          borderRadius="double"
          borderWidth="base"
          background="surface"
        >
          <s-stack gap="base">
            <s-inline-stack align="center" gap="tight">
              <s-badge tone="success">Abinsta Sync</s-badge>
              <s-text tone="subdued">Internal preview · dummy data</s-text>
            </s-inline-stack>
            <s-heading level="2">
              Merchandising cockpit for Instagram-powered storefronts
            </s-heading>
            <s-text tone="subdued">
              Show how creative, commerce, and collaboration meet in the
              embedded Shopify admin experience using mock stats and flows.
            </s-text>
            <s-inline-stack gap="tight" wrap>
              <s-button variant="primary">Launch guided demo</s-button>
              <s-button variant="secondary">Share preview link</s-button>
              <s-button variant="tertiary">Open changelog</s-button>
            </s-inline-stack>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                gap: "12px",
              }}
            >
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    border: "1px solid var(--p-color-border-subdued)",
                    borderRadius: "16px",
                    padding: "14px 16px",
                    background: "var(--p-color-bg-surface-secondary)",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: "1.4rem",
                      fontWeight: 600,
                    }}
                  >
                    {metric.value}
                  </p>
                  <p
                    style={{
                      margin: "4px 0 0",
                      color: "var(--p-color-text-subdued)",
                    }}
                  >
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </s-stack>
        </s-box>

        <s-box
          padding="double"
          borderRadius="double"
          borderWidth="base"
          background="surface"
        >
          <s-inline-stack
            align="center"
            distribution="space-between"
            wrap
            gap="base"
          >
            <s-heading level="3">Quick actions & onboarding</s-heading>
            <s-text tone="subdued">All mocked for show-and-tell sessions</s-text>
          </s-inline-stack>
          <div
            style={{
              marginTop: "20px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "16px",
            }}
          >
            {QUICK_ACTIONS.map((action) => (
              <s-box
                key={action.title}
                padding="base"
                borderWidth="base"
                borderRadius="double"
                background="surface"
                style={{ boxShadow: "inset 0 0 0 1px var(--p-color-border)" }}
              >
                <s-stack gap="tight">
                  <s-text tone="subdued">{action.pill}</s-text>
                  <s-heading level="4">{action.title}</s-heading>
                  <s-text tone="subdued">{action.detail}</s-text>
                  <s-button size="slim" variant="secondary">
                    Open flow
                  </s-button>
                </s-stack>
              </s-box>
            ))}
          </div>
          <div
            style={{
              marginTop: "24px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px",
            }}
          >
            {GUIDE_STEPS.map((step, index) => (
              <s-box
                key={step.title}
                padding="base"
                borderWidth="base"
                borderRadius="base"
                background="surface"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(99,102,241,0.08), transparent)",
                }}
              >
                <s-inline-stack gap="tight" align="center">
                  <s-badge tone="attention">0{index + 1}</s-badge>
                  <s-heading level="4">{step.title}</s-heading>
                </s-inline-stack>
                <s-text tone="subdued">{step.detail}</s-text>
              </s-box>
            ))}
          </div>
        </s-box>

        <s-box
          padding="double"
          borderRadius="double"
          borderWidth="base"
          background="surface"
        >
          <s-stack gap="tight">
            <s-heading level="3">Instagram showcase carousel</s-heading>
            <s-text tone="subdued">
              Mimics a storefront swiper built with the new Shopify React Router
              primitives.
            </s-text>
          </s-stack>
          <div
            style={{
              marginTop: "20px",
              borderRadius: "24px",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div
              style={{
                display: "flex",
                transform: `translateX(-${activeSlide * 100}%)`,
                transition: "transform 400ms ease",
              }}
            >
              {SLIDER_POSTS.map((post) => (
                <div
                  key={post.id}
                  style={{
                    minWidth: "100%",
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(280px, 1fr))",
                    background: "var(--p-color-bg-surface-secondary)",
                  }}
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      minHeight: "320px",
                    }}
                  />
                  <div
                    style={{
                      padding: "28px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      justifyContent: "center",
                    }}
                  >
                    <s-heading level="4">{post.caption}</s-heading>
                    <s-text tone="subdued">{post.date}</s-text>
                    <s-inline-stack gap="tight" tone="subdued" wrap>
                      <s-text>{post.likes} likes</s-text>
                      <s-text>{post.comments} comments</s-text>
                    </s-inline-stack>
                    <s-inline-stack gap="tight" wrap>
                      <s-button size="slim" variant="secondary">
                        Promote post
                      </s-button>
                      <s-button size="slim" variant="tertiary">
                        Map product
                      </s-button>
                    </s-inline-stack>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <s-inline-stack
            align="center"
            distribution="space-between"
            wrap
            gap="base"
            style={{ marginTop: "16px" }}
          >
            <s-inline-stack gap="tight">
              <s-button variant="tertiary" onClick={() => handleSlideChange("prev")}>
                Previous
              </s-button>
              <s-button variant="secondary" onClick={() => handleSlideChange("next")}>
                Next
              </s-button>
            </s-inline-stack>
            <div
              style={{ display: "flex", gap: "6px", position: "relative" }}
              aria-live="polite"
            >
              <span style={SR_ONLY_STYLES}>{sliderAnnouncement}</span>
              {SLIDER_POSTS.map((post, index) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => handleSlideChange(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-pressed={index === activeSlide}
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    border: "none",
                    background:
                      index === activeSlide
                        ? "var(--p-color-bg-fill-success)"
                        : "var(--p-color-bg-fill-tertiary)",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </s-inline-stack>
        </s-box>

        <s-box
          padding="double"
          borderRadius="double"
          borderWidth="base"
          background="surface"
        >
          <s-heading level="3">Performance insights</s-heading>
          <div
            style={{
              marginTop: "16px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            {INSIGHT_CARDS.map((card) => (
              <s-box
                key={card.title}
                padding="base"
                borderWidth="base"
                borderRadius="double"
                background="surface"
              >
                <s-inline-stack gap="tight" align="center">
                  <s-badge tone="info">{card.badge}</s-badge>
                  <s-heading level="4">{card.title}</s-heading>
                </s-inline-stack>
                <s-text tone="subdued">{card.body}</s-text>
              </s-box>
            ))}
          </div>
        </s-box>

        <s-box
          padding="double"
          borderRadius="double"
          borderWidth="base"
          background="surface"
        >
          <s-stack gap="tight">
            <s-heading level="3">Docs & resources</s-heading>
            <s-text tone="subdued">
              Everything a merchant needs to understand the embedded experience.
            </s-text>
          </s-stack>
          <div
            style={{
              marginTop: "16px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px",
            }}
          >
            {RESOURCE_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  border: "1px solid var(--p-color-border)",
                  borderRadius: "16px",
                  padding: "14px 16px",
                  textDecoration: "none",
                  color: "inherit",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontWeight: 500,
                }}
              >
                <span>{link.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </s-box>
      </s-block-stack>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
