import { site } from '../content.js'

/** Where the contact buttons lead: the first one that is filled in, in this order. */
export const contactHref = site.email ? `mailto:${site.email}` : site.linkedin || site.instagram || site.github
