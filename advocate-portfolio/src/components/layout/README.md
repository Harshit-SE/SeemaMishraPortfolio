# layout/

Structural chrome that wraps every page: `Navbar.tsx`, `Footer.tsx`. These
differ from "sections" because they're not part of the scrolling content —
the Navbar stays fixed, the Footer closes the page. Keeping them in their
own folder makes it obvious at a glance which files are "the page" vs
"the frame around the page."
