import Head from 'next/head';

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
    <Head>
      <title>Tidelock Payroll: payroll for teams of 5 to 50</title>
    </Head>
    <Hero />
    <Sponsors />
    <VerticalFeatures />
    <Section title="Who is Tidelock Payroll for?">
      <div className="text-xl leading-9 md:px-20">
        <p>
          Tidelock Payroll is built for companies with 5 to 50 employees that
          don&apos;t have a payroll specialist on staff. You run payroll
          yourself in about ten minutes a month, and we file the taxes.
        </p>
        <p className="mt-6">It fits you best if you:</p>
        <ul className="mt-4 list-disc pl-6">
          <li>pay salaried staff and freelancers in the same month</li>
          <li>work in up to three countries</li>
          <li>want one fixed price per employee, with no setup fee</li>
        </ul>
        <p className="mt-6">
          If you have more than 200 employees, a full HR suite is usually a
          better choice.
        </p>
      </div>
    </Section>
    <Section>
      <div className="text-xl leading-9 md:px-20">
        <h2 className="text-3xl font-semibold text-gray-900">
          Does Tidelock Payroll handle tax filing?
        </h2>
        <p className="mt-6">
          Yes. Every plan files payroll taxes for you, and you get a copy of
          each filing.
        </p>
        <h2 className="mt-12 text-3xl font-semibold text-gray-900">
          How long does setup take?
        </h2>
        <p className="mt-6">
          Most teams are set up in one afternoon. If you&apos;re switching
          provider mid-year, we import your earlier payslips.
        </p>
        <h2 className="mt-12 text-3xl font-semibold text-gray-900">
          What does it cost?
        </h2>
        <p className="mt-6">
          $8 per employee and month. There&apos;s no setup fee and no minimum
          term.
        </p>
        <h2 className="mt-12 text-3xl font-semibold text-gray-900">
          Can I pay freelancers too?
        </h2>
        <p className="mt-6">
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
