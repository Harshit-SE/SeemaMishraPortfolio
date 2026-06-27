# sections/

One file per *page section* from the brief — `Hero.tsx`, `About.tsx`,
`PracticeAreas.tsx`, `Experience.tsx`, `Education.tsx`, `Consultation.tsx`,
`Contact.tsx`, `DisclaimerModal.tsx`. Each section component is "dumb" about
layout positioning — App.tsx decides the ORDER they appear in; each section
just decides how IT looks internally. This is what lets us build and review
one section at a time, exactly like the brief asks.
