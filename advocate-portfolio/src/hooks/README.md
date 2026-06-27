# hooks/

Custom React hooks — reusable pieces of STATEFUL LOGIC, as opposed to
reusable UI. For example, `useActiveSection.ts` (Section 2's scroll-spy
logic) or `useCountUp.ts` (Section 3's animated stat numbers). Anything
that uses `useState`/`useEffect` and could plausibly be reused by more
than one component belongs here instead of being copy-pasted.
