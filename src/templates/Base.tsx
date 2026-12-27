import { Meta } from '../layout/Meta';
import { Section } from '../layout/Section';
import { AppConfig } from '../utils/AppConfig';
import { Banner } from './Banner';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Sponsors } from './Sponsors';
import { VerticalFeatures } from './VerticalFeatures';

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does Tidelock Payroll handle tax filing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Every plan files payroll taxes for you, and you get a copy of each filing.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does setup take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Most teams are set up in one afternoon. If you're switching provider mid-year, we import your earlier payslips.",
      },
    },
    {
      '@type': 'Question',
      name: 'What does it cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "$8 per employee and month. There's no setup fee and no minimum term.",
      },
    },
    {
      '@type': 'Question',
      name: 'Can I pay freelancers too?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, in the same run as your staff. Freelancers get an invoice summary instead of a payslip.',
      },
    },
  ],
};

const Base = () => (
  <div className="text-gray-600 antialiased">
    <Meta title={AppConfig.title} description={AppConfig.description} />
    <Hero />
    <Sponsors />
    <VerticalFeatures />
    <Section>
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold text-gray-900">
          Does Tidelock Payroll handle tax filing?
        </h2>
        <p className="mt-6 text-xl leading-9">
          Yes. Every plan files payroll taxes for you, and you get a copy of
          each filing.
        </p>
      </div>
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold text-gray-900">
          How long does setup take?
        </h2>
        <p className="mt-6 text-xl leading-9">
          Most teams are set up in one afternoon. If you&apos;re switching
          provider mid-year, we import your earlier payslips.
        </p>
      </div>
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold text-gray-900">
          What does it cost?
        </h2>
        <p className="mt-6 text-xl leading-9">
          $8 per employee and month. There&apos;s no setup fee and no minimum
          term.
        </p>
      </div>
      <div className="text-center">
        <h2 className="text-3xl font-semibold text-gray-900">
          Can I pay freelancers too?
        </h2>
        <p className="mt-6 text-xl leading-9">
          Yes, in the same run as your staff. Freelancers get an invoice summary
          instead of a payslip.
        </p>
      </div>
    </Section>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
    />
    <Banner />
    <Footer />
  </div>
);

export { Base };
