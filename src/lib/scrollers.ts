/** Gives a keyboard stop to each program, table and drawing that is wider than its place, and to no other:
    not every browser lets the keyboard scroll one without it. */
const wide = "pre, table, .drawing";
const sizes = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    if (target.scrollWidth > target.clientWidth + 1 && getComputedStyle(target).overflowX !== "visible") target.setAttribute("tabindex", "0");
    else if (target !== document.activeElement) target.removeAttribute("tabindex");
  }
});
for (const one of document.querySelectorAll(`.prose-page :is(${wide})`)) sizes.observe(one);
