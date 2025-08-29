import { siteConfig } from '../../config/site.js';

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-neutral-50 py-6 mt-16">
      <div className="container mx-auto text-center">
        <p>Email: <a href={`mailto:${siteConfig.contact.email}`} className="underline">{siteConfig.contact.email}</a></p>
        <p>Tel: <a href={`tel:${siteConfig.contact.phone}`} className="underline">{siteConfig.contact.phone}</a></p>
        <p className="mt-4">{siteConfig.developer.copyright}</p>
      </div>
    </footer>
  );
}