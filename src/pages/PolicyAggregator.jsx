import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet-async";

const PolicyAggregator = () => {
  useEffect(() => {
    if (window.scrollY > 100) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, []);
  return (
    <>
      <Helmet>
        <title>Policy Aggregator | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="This policy outlines the structured grievance redressal mechanism implemented by Junoon Capital Services Private Limited for issues arising under the Account Aggregator (AA) ecosystem. The objective is to ensure timely, transparent, and fair handling of complaints and concerns raised by customers, and to comply with the directions issued by the Reserve Bank of India (RBI) and relevant regulatory authorities. The policy also seeks to instill customer confidence in the organization’s commitment to responsible data handling and financial integrity."
        />
        <meta
          name="keywords"
          content="loan, fianace, junoon capital, Accredit Tech, CIBIL Authorized Partner, CRIF High Mark, Equifax, Experian"
        />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>
      <Navbar />
      <PageHead
        badge="Policy Aggregator"
        title="Grievance Redressal Policy for Account Aggregator Related Issues"
        desc="Grievance Redressal Policy for Account Aggregator Related Issues"
      />
      <section id="contact" className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Grievance Redressal Policy for Account Aggregator Related Issues
            </h1>
          </div>

          {/* Content */}
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              <strong>1- Objective: </strong>
              This policy outlines the structured grievance redressal mechanism
              implemented by Junoon Capital Services Private Limited for issues
              arising under the Account Aggregator (AA) ecosystem. The objective
              is to ensure timely, transparent, and fair handling of complaints
              and concerns raised by customers, and to comply with the
              directions issued by the Reserve Bank of India (RBI) and relevant
              regulatory authorities. The policy also seeks to instill customer
              confidence in the organization’s commitment to responsible data
              handling and financial integrity.
            </p>

            <p>
              <strong>2- Scope: </strong>
              This policy applies to all customers and stakeholders interacting
              with Junoon Capital within the Account Aggregator ecosystem. It
              includes complaints related to:
            </p>

            <ul className="list-disc pl-6 space-y-1">
              <li>
                Consent management issues such as authorization or revocation
                failures
              </li>
              <li>
                Unauthorized data access or data shared without valid consent
              </li>
              <li>
                Technical failures in data sharing, including delays or failures
              </li>
              <li>
                Inaccurate or incomplete data retrieved via the AA network
              </li>
              <li>
                Issues concerning Junoon Capital’s role as Financial Information
                User (FIU) or Financial Information Provider (FIP)
              </li>
            </ul>

            <p>
              <strong>3- Grievance Reporting Channels (Level 1): </strong>
              Customers may lodge complaints through the following official
              channels. Each complaint will be acknowledged within 48 hours and
              resolved within 10 working days, subject to the nature of the
              grievance.
            </p>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border px-4 py-2 text-left font-semibold">
                      Channel
                    </th>
                    <th className="border px-4 py-2 text-left font-semibold">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border px-4 py-2">Email</td>
                    <td className="border px-4 py-2">
                      <a
                        href="mailto:info@junooncapital.com"
                        className="text-blue-600 hover:underline"
                      >
                        info@junooncapital.com
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">
                      Customer Support Portal
                    </td>
                    <td className="border px-4 py-2">
                      <a
                        href="https://www.junooncapital.com"
                        className="text-blue-600 hover:underline"
                      >
                        www.junooncapital.com
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Phone Support</td>
                    <td className="border px-4 py-2">
                      <a
                        href="tel:+919311343335"
                        className="text-blue-600 hover:underline"
                      >
                        +91 9311343335 (Mon–Sat, 10 AM–6 PM)
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Registered Office</td>
                    <td className="border px-4 py-2">
                      Junoon Capital Services Pvt. Ltd,
                      <br />
                      Property No. 6, POCKET 3, BLOCK B,
                      <br />
                      Sector-17, Dwarka, New Delhi - 110078
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              Each complaint will be issued a unique ticket number for tracking.
              Customers are advised to retain this reference for future
              communication.
            </p>

            <p>
              <strong>4- Escalation Matrix: </strong>
              If the grievance remains unresolved or the customer is
              dissatisfied with the resolution at Level 1, the following
              escalation structure applies:
            </p>

            <div>
              <p className="font-semibold">Level 2 – Nodal Officer</p>
              <p>Name: Sachin Kumar Srivastava</p>
              <p>Email: grievance@junooncapital.com</p>
              <p>Phone: +91 9311343335</p>
              <p>Resolution TAT: 10 working days</p>
            </div>

            <div>
              <p className="font-semibold">
                Level 3 – Principal Nodal Officer (PNO)
              </p>
              <p>Email: nodal.gro@junooncapital.com</p>
              <p>Phone: +91 9555474752</p>
              <p>Resolution TAT: 10 working days</p>
            </div>

            <p>
              <strong>Level 4 – RBI Ombudsman: </strong>
              If the complaint is not resolved within 30 days or the resolution
              is unsatisfactory, customers may approach the RBI Integrated
              Ombudsman via the Complaint Management System (CMS):{" "}
              <a
                href="https://cms.rbi.org.in"
                className="text-blue-600 hover:underline"
                rel="nofollow"
              >
                https://cms.rbi.org.in
              </a>
            </p>

            <p>
              <strong>5- Complaint Acknowledgment & Monitoring: </strong>
              Junoon Capital will acknowledge complaints within 48 hours, share
              the expected resolution timeline, provide periodic updates, log
              all cases in the internal CRM, and maintain records for audit and
              compliance purposes.
            </p>

            <p>
              <strong>6- Governance & Oversight: </strong>
              The grievance redressal process is overseen by the Grievance
              Redressal Committee, which reviews trends, recommends
              improvements, and monitors regulatory compliance quarterly.
            </p>

            <p>
              <strong>7- Staff Training & Customer Education: </strong>
              Employees receive regular training on AA grievance handling.
              Customers are educated on consent usage, identifying unauthorized
              access, and contacting support for timely resolution.
            </p>

            <p>
              <strong>8- Review & Revision: </strong>
              This policy is reviewed annually or as required due to regulatory,
              technological, or internal audit changes and is published on
              Junoon Capital’s website.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PolicyAggregator;
