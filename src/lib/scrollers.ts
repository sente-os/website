/** Gives a keyboard stop to each program, table and drawing that is wider than its place, and to no other:
    not every browser lets the keyboard scroll one without it. */
const sizes = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    if (target.scrollWidth > target.clientWidth + 1) target.setAttribute("tabindex", "0");
    else if (target !== document.activeElement) target.removeAttribute("tabindex");
  }
});
const scrollers = ".prose-page pre, .prose-page .drawing, .newsletter table:not(.questions, .quote)";
for (const one of document.querySelectorAll(scrollers)) sizes.observe(one);
