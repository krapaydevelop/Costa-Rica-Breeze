import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Terms of Use — Costa Rica Breeze",
  description:
    "Website Use Policy and Acceptable Use Policy for the Costa Rica Breeze Leisure Restaurant & Bar official website.",
};

// TODO(owner): resolve two inconsistencies before relying on this page:
// 1. §6/§15/§17 reference https://costaricabreezeleisurehub.com — the live site is
//    currently https://costa-rica-breeze.vercel.app. If the custom domain is not yet
//    provisioned and DNS-pointed, this policy references a URL that does not resolve.
// 2. §11 and §17 reference manager@costaricabreezeleisurehub.com — earlier in this
//    project the DPO contact was infofizokratel@gmail.com. Confirm whether these are
//    the same contact or two distinct addresses, and update one document to match.

const sections = [
  {
    title: "1. Introduction",
    paragraphs: [
      "This Website Use Policy governs access to and use of the official Costa Rica Breeze digital platform.",
      "By accessing or using the website, visitors agree to comply with this policy and applicable laws of the Republic of Uganda.",
    ],
  },
  {
    title: "2. Permitted Use",
    paragraphs: [
      "Visitors may use the website to explore the restaurant, bar and nightclub, sauna and steam facilities, salon and barbershop, car wash, and events services.",
      "Visitors may also view published information, access contact details, make legitimate enquiries and request reservations.",
    ],
  },
  {
    title: "3. User Responsibilities",
    paragraphs: [
      "Users must provide accurate information, respect intellectual property rights, comply with applicable laws and avoid misuse of the website.",
      "Impersonation, fraudulent enquiries, harassment, unauthorised access and malicious activities are prohibited.",
    ],
  },
  {
    title: "4. Prohibited Activities",
    paragraphs: [
      "Visitors must not attempt to compromise website security, introduce malicious software, conduct unauthorised scraping, disrupt website operations or misuse business information for fraudulent or misleading purposes.",
      "The Business reserves the right to restrict access where reasonably necessary to protect its digital infrastructure and legitimate business interests.",
    ],
  },
  {
    title: "5. Bookings and Reservations",
    paragraphs: [
      "Submitting a contact form, WhatsApp message or reservation request does not automatically confirm a booking.",
      "Reservations become confirmed only upon acceptance by an authorised Costa Rica Breeze representative and satisfaction of any applicable confirmation requirements.",
      "Specific deposit, cancellation, admission and event conditions may apply.",
    ],
  },
  {
    title: "6. Service Information and Pricing",
    paragraphs: [
      "Menus, prices, operating hours, promotional packages, service availability and event schedules may change.",
      "Customers should verify important details directly with management before relying on published information.",
      "Commercial transactions will be subject to the applicable transaction disclosures and terms presented before completion.",
    ],
  },
  {
    title: "7. Age Restrictions and Responsible Use",
    paragraphs: [
      "Customers must comply with applicable age restrictions, venue admission requirements, identification procedures and licensing conditions.",
      "The Business reserves the right to refuse access to restricted services in accordance with applicable law.",
    ],
  },
  {
    title: "8. Intellectual Property",
    paragraphs: [
      "Business branding, original photographs, videos, designs, written content and other protected materials displayed on the website remain the property of their respective owners.",
      "Unauthorised commercial reproduction, redistribution, modification or misuse is prohibited unless permitted by law or authorised in writing.",
      "Third-party trademarks and materials remain the property of their respective rights holders.",
    ],
  },
  {
    title: "9. User-Submitted Content",
    paragraphs: [
      "Users submitting reviews, photographs, videos or other content must have the necessary rights and permissions.",
      "Submitting content does not automatically transfer copyright ownership to Costa Rica Breeze.",
      "Publication or promotional use will require an appropriate legal basis and any necessary permissions or consent.",
    ],
  },
  {
    title: "10. Third-Party Platforms",
    paragraphs: [
      "The website may link to WhatsApp, Instagram, TikTok, Google Maps, TripAdvisor and other external services.",
      "These platforms operate independently under their own conditions and privacy policies.",
      "Costa Rica Breeze does not control their independent availability, security or data-handling practices.",
    ],
  },
  {
    title: "11. Privacy and Personal Information",
    paragraphs: [
      "Personal information collected through the website and associated business communication channels will be handled under applicable Ugandan data protection legislation.",
      "Visitors should consult the separate Costa Rica Breeze Privacy Notice for information regarding personal data collection, processing, disclosure, retention and individual rights.",
      "Privacy-related enquiries may be directed to:",
      "Email: manager@costaricabreezeleisurehub.com",
      "The designated data protection contact will be identified in the Privacy Notice.",
    ],
  },
  {
    title: "12. Website Availability and Security",
    paragraphs: [
      "The Business makes reasonable efforts to maintain website availability and security.",
      "Temporary interruptions may occur because of maintenance, hosting problems, network failures, technical upgrades or circumstances outside the Business's reasonable control.",
      "The Business may restrict or temporarily suspend website functionality where necessary for maintenance, security or legal compliance.",
    ],
  },
  {
    title: "13. Disclaimer and Limitation of Liability",
    paragraphs: [
      "Website content is provided primarily for informational and promotional purposes.",
      "Reasonable care is taken to maintain accurate information, but uninterrupted access and the accuracy of every published item cannot be guaranteed.",
      "To the extent permitted by applicable law, the Business shall not be responsible for losses arising solely from temporary website interruptions, third-party platform failures or circumstances outside its reasonable control.",
      "Nothing in this policy excludes liability or consumer rights that cannot lawfully be excluded under Ugandan law.",
    ],
  },
  {
    title: "14. Access Restriction",
    paragraphs: [
      "Costa Rica Breeze may restrict access to visitors or systems that breach this policy, attempt fraudulent activities, interfere with website security or engage in unlawful conduct.",
      "Appropriate action may be taken in accordance with applicable law.",
    ],
  },
  {
    title: "15. Changes to This Policy",
    paragraphs: [
      "This policy may be updated to reflect changes in legislation, technology, business operations and website functionality.",
      "The current version will be published at the official website:",
      "https://costaricabreezeleisurehub.com",
      "The effective date will be displayed on the applicable policy version.",
    ],
  },
  {
    title: "16. Governing Law",
    paragraphs: [
      "This policy shall be interpreted in accordance with the laws of the Republic of Uganda.",
      "Disputes should first be referred to Costa Rica Breeze management for appropriate resolution, without limiting any statutory rights or remedies available to customers.",
    ],
  },
  {
    title: "17. Official Business Contact",
    paragraphs: [
      "Business Name: Costa Rica Breeze Leisure Restaurant & Bar",
      "Official Website: https://costaricabreezeleisurehub.com",
      "Management Email: manager@costaricabreezeleisurehub.com",
      "Telephone and WhatsApp: +256 774 313 967",
      "Physical Location: Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda.",
      "Registered Legal Entity: Costa Rica Breeze Leisure Hubs",
    ],
  },
  {
    title: "18. Final Declaration",
    paragraphs: [
      "Costa Rica Breeze is committed to maintaining a secure, professional and responsible digital environment.",
      "This policy establishes the standards governing website use and protects the legitimate interests of the Business, its customers, its brand and its digital operations.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <header className="border-b border-surface-charcoal/10 pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-forest">
            COSTA RICA BREEZE
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-emerald">
            WEBSITE USE POLICY
          </h1>
          <p className="mt-2 text-lg text-surface-charcoal/80">
            Terms of Website Use and Acceptable Use Policy
          </p>
          <div className="mt-6 space-y-1 text-sm text-surface-charcoal/80">
            <p><strong>Effective Date:</strong> 1 December 2026</p>
            <p><strong>Version:</strong> 1.0</p>
            <p><strong>Business:</strong> Costa Rica Breeze Leisure Restaurant &amp; Bar</p>
            <p><strong>Official Website:</strong> https://costaricabreezeleisurehub.com</p>
            <p><strong>Official Management Email:</strong> manager@costaricabreezeleisurehub.com</p>
            <p>
              <strong>Location:</strong> Makerere Kavule, Bombo Road, next to Tosha Petrol
              Station, Kampala, Uganda.
            </p>
          </div>
          <p className="mt-5 leading-7 text-surface-charcoal/80">
            All references to the official Costa Rica Breeze website and management contact
            within this policy shall refer to the details listed above.
          </p>
        </header>

        <div className="mt-10 space-y-9 leading-7 text-surface-charcoal/85">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold tracking-tight text-brand-emerald">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.title === "18. Final Declaration" && (
                <>
                  <p className="mt-5 font-semibold uppercase tracking-wide text-brand-emerald">
                    COSTA RICA BREEZE LEISURE RESTAURANT &amp; BAR
                  </p>
                  <p className="mt-1 italic">EAT. UNWIND. CELEBRATE.</p>
                </>
              )}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
