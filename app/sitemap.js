import { projects, testimonials } from '@/data/site';

const baseUrl = 'https://shihabratul-ads.netlify.app';

export default function sitemap() {
  const staticRoutes = [
    { url: `${baseUrl}/`, priority: 1 },
  ];

  const caseStudyRoutes = projects.map((p) => ({
    url: `${baseUrl}/case-studies/${p.slug}`,
    priority: 0.8,
  }));

  const testimonialRoutes = testimonials.map((t) => ({
    url: `${baseUrl}/testimonials/${t.slug}`,
    priority: 0.5,
  }));

  return [...staticRoutes, ...caseStudyRoutes, ...testimonialRoutes];
}
