# ui/

Small, generic, reusable pieces with NO knowledge of the advocate's content
— `Button.tsx`, `Card.tsx`, `SectionHeading.tsx`. The rule: a file belongs
here only if you could drop it into a completely different website and it
would still make sense. This is what "no duplicated code" means in
practice — we build the button once, then every section imports it.
