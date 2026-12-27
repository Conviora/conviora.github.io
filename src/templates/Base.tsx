import Head from 'next/head';

import { Meta } from '../layout/Meta';
import { Section } from '../layout/Section';
import { AppConfig } from '../utils/AppConfig';
import { Banner } from './Banner';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Sponsors } from './Sponsors';
import { VerticalFeatures } from './VerticalFeatures';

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
    <Banner />
    <Footer />
  </div>
);

export { Base };
