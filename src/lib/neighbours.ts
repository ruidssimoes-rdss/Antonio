// A section page's Previous and Next: the pages before and after it in its
// section's list, wrapping round at the ends.
function neighbours<T extends { slug: string; name: string }>(list: T[], item: T, section: string) {
  const index = list.indexOf(item)
  const at = (offset: number) => {
    const { slug, name } = list[(index + offset + list.length) % list.length]
    return { href: `${section}/${slug}`, name }
  }
  return { prev: at(-1), next: at(1) }
}

export { neighbours }
