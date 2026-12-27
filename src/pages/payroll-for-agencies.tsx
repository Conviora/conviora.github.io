import Link from 'next/link';

import { Meta } from '../layout/Meta';
import { Section } from '../layout/Section';
import { Footer } from '../templates/Footer';

const PayrollForAgencies = () => (
  <div className="text-gray-600 antialiased">
    <Meta
      title="Payroll for agencies"
      description="Tidelock Payroll lets you pay staff and freelancers in one run, and keeps the cost per project visible."
    />
    <Section>
      <h1 className="text-4xl font-bold text-gray-900">Payroll for agencies</h1>
      <p className="mt-6 text-xl leading-9">
        Agencies rarely have the same team two months in a row. Tidelock Payroll
        lets you pay staff and freelancers in one run, and keeps the cost per
        project visible.
      </p>

      <h2 className="mt-12 text-3xl font-semibold text-gray-900">
        What you get
      </h2>
      <ul className="mt-6 list-disc pl-6 text-xl leading-9">
        <li>One monthly run for staff and freelancers</li>
        <li>Hours per client, imported from your time tracker</li>
        <li>Tax filing for every employee, included in the price</li>
      </ul>

      <h2 className="mt-12 text-3xl font-semibold text-gray-900">
        How it works
      </h2>
      <ol className="mt-6 list-decimal pl-6 text-xl leading-9">
        <li>Connect your time tracker, or upload a spreadsheet.</li>
        <li>Check the hours per person and approve them.</li>
        <li>We pay everyone on the same day and file the taxes.</li>
      </ol>

      <h2 className="mt-12 text-3xl font-semibold text-gray-900">
        What it costs
      </h2>
      <p className="mt-6 text-xl leading-9">
        An agency with 12 employees pays $96 a month. Freelancers are free, so a
        busy month doesn&apos;t cost more.
      </p>
      <p className="mt-6 text-xl leading-9">
        <Link href="/" className="text-primary-500">
          Compare Tidelock Payroll with your current setup
        </Link>
      </p>
    </Section>
    <Footer />
  </div>
);

export default PayrollForAgencies;
