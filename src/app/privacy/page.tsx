// DRAFT — prepared for management review; obtain Ugandan legal review before publishing.
import { SiteFooter } from "@/components/layout/site-footer";
import { BUSINESS } from "@/lib/site-settings";
import { getPublicPageMetadata } from "@/lib/seo/metadata";
import { PageJsonLd } from "@/components/page-json-ld";

const privacyTitle = "Privacy Notice | Costa Rica Breeze Leisure Hub, Kampala";
export const metadata = getPublicPageMetadata({
  title: privacyTitle,
  description: "Learn how Costa Rica Breeze handles information from website visits, enquiry and booking forms, and analytics. Find Data Protection Officer contact details.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageJsonLd title={privacyTitle} path="/privacy" />
      <main className="mx-auto max-w-3xl px-6 py-16 leading-7">
        <h1 className="text-3xl font-semibold tracking-tight">Privacy Notice</h1>
        <p className="mt-3 text-sm text-surface-charcoal/70">Costa Rica Breeze Leisure Hub · Last updated: 24 December 2026</p>
        <p className="mt-6 text-surface-charcoal/80">
          This notice describes information processed when you use our website or submit an enquiry or booking request. We handle personal data in accordance with the Uganda Data Protection and Privacy Act, 2019 and applicable regulations.
        </p>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">Information we receive</h2>
          <p>Our enquiry form asks for your name, telephone number and message; email is optional. It can also include the service department and subject. A booking request can include your name, telephone number, optional email, requested date and time, party size, booking type, department and message. The forms include an automated abuse prevention field. Our API also derives a one-way hash from the request IP address for enquiry and booking processing; the raw IP is not placed in that record by our application.</p>
          <p>Our hosting and database providers may process technical request information in their infrastructure logs. The site does not require an account for public enquiries.</p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">How we use it</h2>
          <p>We use submitted details to receive, review and respond to enquiries and booking requests, contact you about the request, protect the forms from abuse, and meet legal obligations. A submitted request is not itself a confirmed reservation. We do not use website form data for marketing unless you separately agree.</p>
          <p>Processing is based on your request and consent when you submit a form, our legitimate interests in handling enquiries and maintaining site security, and any legal obligations that apply.</p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">Service providers and other sharing</h2>
          <p>Website form records are submitted to Supabase for storage where the service is configured. Vercel hosts the website and may process infrastructure and request logs. If you choose to open WhatsApp, Meta processes that conversation under its own terms and privacy information. We do not sell personal information. We may disclose information when required by law or to protect rights and security.</p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">Retention and security</h2>
          <p>We keep enquiry and booking information only for the time reasonably needed to handle the request, meet applicable legal recordkeeping requirements and maintain security. Contact the Data Protection Officer for information about a particular record or to request action under applicable law. We use reasonable safeguards for information handled by the website and restrict access to authorised users, but no online service can promise absolute security.</p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">Your choices and rights</h2>
          <p>Subject to applicable law, you may request access to or correction of personal information, ask for deletion, object to or restrict processing, or withdraw consent where processing relies on consent. You may also complain to Uganda’s Personal Data Protection Office. Contact our Data Protection Officer to make a request; we will respond within the period required by applicable law.</p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">Cookies and analytics</h2>
          <p>We use Vercel Web Analytics to understand aggregate website traffic. The site also sends limited interaction-event names and coarse categories for phone and WhatsApp clicks, form outcomes, directions, service-page views, menu views and gallery use. It does not send form contents, names, phone numbers, email addresses or free text as analytics event properties. Vercel may process these measurements as our analytics provider. This website does not currently include Vercel Speed Insights. Authenticated administration may use technical session mechanisms, and providers may use necessary infrastructure technologies to operate and secure their services.</p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p>{BUSINESS.addressFull}</p>
          <p>For privacy requests, use the contact form or telephone and WhatsApp details on our contact page.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
