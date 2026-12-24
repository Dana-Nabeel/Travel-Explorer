/**
 * Layout wrapper kept from the earlier scroll-reveal version.
 * Section content no longer fades in on scroll: motion is reserved for the hero intro and for
 * responses to what the visitor does (filtering, paging, saving, switching tabs).
 */
// eslint-disable-next-line no-unused-vars
export default function Reveal({ as: Tag = "div", delay, y, stagger, className = "", children, ...rest }) {
  return <Tag className={className} {...rest}>{children}</Tag>;
}
