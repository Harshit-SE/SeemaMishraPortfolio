/**
 * SHARED TYPES
 * ------------------------------------------------------------------
 * Why a dedicated types file?
 * As the site grows, the same shapes of data get reused in many places —
 * a "practice area" card shape is needed by both the Practice Areas section
 * AND, later, maybe a footer "quick links" list. Defining the interface
 * ONCE here means every component that uses it gets full autocomplete and
 * compile-time errors if the data shape ever drifts (e.g. someone forgets
 * to pass a required field).
 *
 * Rule of thumb we'll follow throughout this project:
 * - A type used by exactly ONE component -> defined at the top of that
 *   component's own file.
 * - A type used by TWO OR MORE components -> belongs here instead.
 */

// Site-wide configuration — phone numbers, email, address, social links.
// Centralizing this means changing the advocate's phone number once here
// updates the Hero section, the Contact section, and the footer simultaneously.
export interface SiteConfig {
  advocateName: string;
  designation: string;
  shortIntro: string;
  phone: string;
  whatsappNumber: string; // digits only, no symbols — required by the wa.me link format
  email: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
  };
  socials: {
    label: string;
    url: string;
  }[];
}

// One row in the navigation bar (Section 2 of the brief).
export interface NavItem {
  label: string;
  href: string; // matches the `id` attribute of the <section> it should scroll to
}

// One of the four animated stat cards in the Hero (Section 3).
export interface StatItem {
  label: string;
  value: number;
  suffix?: string; // e.g. "+" or "%"
}

// One card in the Practice Areas grid (Section 5).
export interface PracticeArea {
  title: string;
  description: string;
  icon: string; // name of a lucide-react icon component, resolved at render time
}

// One entry in the Notable Cases timeline (Section 6).
export interface CaseTimelineItem {
  year: string;
  title: string;
  court: string;
  description: string;
}

// One entry in the Education timeline (Section 7).
export interface EducationItem {
  year: string;
  title: string;
  institution: string;
}

// One row of the weekly consultation schedule (Section 8).
export interface ScheduleRow {
  days: string;
  hours: string;
  note?: string;
}
