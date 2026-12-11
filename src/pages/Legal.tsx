type Kind = "terms" | "privacy";

type Section = { id: string; title: string; paras: string[]; list?: string[] };

type LegalDoc = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Section[];
};

const UPDATED = "11 December 2026";

const TERMS: LegalDoc = {
  eyebrow: "Legal",
  title: "Terms of Service",
  intro:
    "These terms govern your use of the Ayubowan website and the demo enquiry form. Plain language, no surprises.",
  sections: [
    {
      id: "terms-scope",
      title: "Scope of these terms",
      paras: [
        "This website presents the AYUBOWAN hospitality platform and is operated from Hatton, Sri Lanka. By visiting the site you agree to these terms. If you do not agree with them, please stop using the site.",
      ],
    },
    {
      id: "terms-site",
      title: "What this site is",
      paras: [
        "This site is a presentation of the platform, its capabilities and its positioning. Interfaces, screens and package details shown here are illustrative and may evolve. The platform itself is provided under a separate written agreement.",
        "Nothing on this site is an offer capable of acceptance, a binding quotation, or a guarantee of availability. Pricing shown on the site is indicative until confirmed in a written proposal.",
      ],
    },
    {
      id: "terms-use",
      title: "Using the site",
      paras: ["You are welcome to browse, read and share links to this site. When you use it, please:"],
      list: [
        "use the site lawfully and make only genuine enquiries;",
        "do not attempt to interfere with the site, its security, or other visitors' use of it;",
        "do not scrape, republish or resell the site's content at scale without our written permission.",
      ],
    },
    {
      id: "terms-ip",
      title: "Intellectual property",
      paras: [
        "The Ayubowan name, wordmark, copy, photography, film, interface designs and code on this site belong to Ayubowan or are used under licence. You may view the site and link to it. Copying, adapting, redistributing or using the content for commercial purposes requires our written permission.",
      ],
    },
    {
      id: "terms-enquiries",
      title: "Demo enquiries",
      paras: [
        "The demo form composes an email in your own mail application; the site does not submit or store the details you enter. We receive them only when you choose to send that email.",
        "When you send an enquiry, you agree that we may reply using the contact details you provided. An enquiry does not create a contract or oblige either side to proceed.",
      ],
    },
    {
      id: "terms-accuracy",
      title: "Accuracy and availability",
      paras: [
        "We aim to keep the site accurate and available, but it is provided as is and as available, without warranties of any kind to the extent the law allows. Platform features may change as the product develops.",
      ],
    },
    {
      id: "terms-third-party",
      title: "Third-party links",
      paras: [
        "The site may link to websites we do not operate. We are not responsible for their content, terms or privacy practices, and a link does not imply endorsement.",
      ],
    },
    {
      id: "terms-liability",
      title: "Limitation of liability",
      paras: [
        "To the extent permitted by law, Ayubowan is not liable for indirect or consequential loss arising from your use of, or inability to use, this website. Nothing in these terms limits any liability that cannot lawfully be limited.",
      ],
    },
    {
      id: "terms-changes",
      title: "Changes to these terms",
      paras: [
        "We may update these terms as the site or the platform changes. The date at the top of this page shows the current version. Continued use of the site after a change means you accept the updated terms.",
      ],
    },
    {
      id: "terms-contact",
      title: "Contact",
      paras: [
        "Questions about these terms can be sent to hello@ayubowan.lk or by post to Ayubowan, Hatton, Sri Lanka.",
      ],
    },
  ],
};

const PRIVACY: LegalDoc = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  intro:
    "What happens to information when you visit this site or send a demo enquiry — in plain terms.",
  sections: [
    {
      id: "privacy-overview",
      title: "Overview",
      paras: [
        "This policy explains how information is handled on the Ayubowan website. Questions can be sent to hello@ayubowan.lk at any time.",
      ],
    },
    {
      id: "privacy-provide",
      title: "Information you give us",
      paras: [
        "The demo enquiry form asks for your property name, your name, email address, phone or WhatsApp number, property type, room count, the package you are considering, and any message you add.",
        "The form prepares an email draft in your own mail application. The site does not transmit or store those details itself — we receive them only when you choose to send the email. We also receive anything you include when you write to us directly.",
      ],
    },
    {
      id: "privacy-automatic",
      title: "Information collected automatically",
      paras: [
        "This site does not use analytics, advertising pixels or tracking cookies. Fonts, images and video are served from the site itself rather than third-party embeds.",
        "Our hosting provider may keep standard technical logs, such as IP addresses and requested pages, for security and reliability. These logs are not used to profile visitors.",
      ],
    },
    {
      id: "privacy-use",
      title: "How we use information",
      paras: ["Information you send us is used only to:"],
      list: [
        "respond to your enquiry and arrange a walkthrough;",
        "understand what properties like yours need from the platform;",
        "improve the clarity of this site and our communications.",
      ],
    },
    {
      id: "privacy-sharing",
      title: "When information is shared",
      paras: [
        "We do not sell personal information. We may share it with service providers that help us operate email and hosting, under confidentiality obligations, or where the law requires it.",
      ],
    },
    {
      id: "privacy-retention",
      title: "Retention",
      paras: [
        "Enquiry correspondence is kept only as long as needed to respond, follow up, and maintain reasonable business records, after which it is deleted.",
      ],
    },
    {
      id: "privacy-rights",
      title: "Your choices",
      paras: [
        "You can ask us to access, correct or delete information you have sent, or to stop further contact, by emailing hello@ayubowan.lk. We will respond within a reasonable time.",
      ],
    },
    {
      id: "privacy-security",
      title: "Security",
      paras: [
        "We take reasonable technical and organisational measures to protect information. Email is not completely secure, so please avoid sending sensitive details such as payment information.",
      ],
    },
    {
      id: "privacy-children",
      title: "Children",
      paras: [
        "This site is intended for hospitality businesses and is not directed at children. Please do not send us information about a child.",
      ],
    },
    {
      id: "privacy-changes",
      title: "Changes and contact",
      paras: [
        "If this policy changes, the date at the top of the page will be updated. For any question about privacy, write to hello@ayubowan.lk or to Ayubowan, Hatton, Sri Lanka.",
      ],
    },
  ],
};

export default function LegalPage({ kind }: { kind: Kind }) {
  const doc = kind === "terms" ? TERMS : PRIVACY;
  return (
    <article className="page legal">
      <header className="page-hero">
        <div className="shell">
          <p className="eyebrow" data-reveal>
            {doc.eyebrow}
          </p>
          <h1 className="page-title" data-reveal>
            {doc.title}
          </h1>
          <p className="page-lede" data-reveal>
            {doc.intro}
          </p>
          <p className="page-updated" data-reveal>
            Last updated · {UPDATED}
          </p>
        </div>
      </header>

      <div className="shell legal__layout">
        <nav className="legal__toc" aria-label="On this page">
          <p className="eyebrow">On this page</p>
          <ol>
            {doc.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal__body">
          {doc.sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className="legal__section"
              data-reveal
            >
              <h2>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <p className="legal__foot">
            This page is part of the AYUBOWAN brand site · Hatton, Sri Lanka ·{" "}
            <a href="mailto:hello@ayubowan.lk">hello@ayubowan.lk</a>
          </p>
        </div>
      </div>
    </article>
  );
}
