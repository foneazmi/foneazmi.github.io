interface SEOProps {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
}

const SITE_URL = "https://foneazmi.github.io";
const SOCIAL_IMAGE = `${SITE_URL}/icons/icon-512x512.png`;

export const SEO = ({
  title,
  description,
  path,
  noindex = false,
}: SEOProps) => {
  const canonicalUrl = path ? `${SITE_URL}${path}` : undefined;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Farkhan Azmi" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:image" content={SOCIAL_IMAGE} />
      <meta property="og:image:width" content="512" />
      <meta property="og:image:height" content="512" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SOCIAL_IMAGE} />
    </>
  );
};
