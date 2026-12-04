import { nav, site } from '@/content/site';
import NavbarClient from './NavbarClient';

export default function Navbar() {
  return (
    <NavbarClient
      links={nav.links.map((l) => ({ ...l }))}
      cta={{ ...nav.cta }}
      wordmark={site.wordmark}
      subLabel={site.subLabel}
      schoolName={site.schoolName}
      email={site.contact.email}
    />
  );
}
