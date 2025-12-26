import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet-async";

const complaints = [
  {
    S_NO: 1,
    Types_Of_complaints: "Payment Updation Related",
    TAT: "1-2 Working days",
    Responding_Officer_Email: "payments@junooncapital.com",
    Remedial_Action_Taken: [
      "Customer lodge a Complaint.",
      "Team Reconcile the bank statement of the customer with the company.",
      "Update the same in account of customer.",
      "Update the status to the customer.",
    ],
  },
  {
    S_NO: 2,
    Types_Of_complaints: "Payment Refund Related",
    TAT: "7-10 working days",
    Responding_Officer_Email: "payments@junooncapital.com",
    Remedial_Action_Taken: [
      "Customer lodge a Complaint.",
      "Team Reconcile the bank statement of the customer with the company.",
      "If excess amount credited or there is double deduction by NACH or manual Payment.",
      "Team refund the amount in the Customer’s bank account within 7-10 working days.",
      "Update the customer about the Same.",
    ],
  },
  {
    S_NO: 3,
    Types_Of_complaints: "Loan status related",
    TAT: "2-3 working days",
    Responding_Officer_Email: "care@junooncapital.com",
    Remedial_Action_Taken: [
      "Customer lodge a Complaint.",
      "Team contact the credit department.",
      "Get the information about stage of customer loan disbursement.",
      "Update the same to the customer.",
    ],
  },
  {
    S_NO: 4,
    Types_Of_complaints: "Collections/Recovery Related",
    TAT: "4-5 working days",
    Responding_Officer_Email: [
      "care@junooncapital.com",
      "payments@junooncapital.com",
    ],
    Remedial_Action_Taken: [
      "Customer can lodge a complaint by calling customer support or by sending us an Email.",
      "Team check the account of customer.",
      "Check why the customer is facing such issue.",
      "If the amount of the loan is pending, understand the case of the customer.",
      "Guide the customer about payment cycle.",
      "Update the same to the customer.",
    ],
  },
  {
    S_NO: 5,
    Types_Of_complaints: "Other Complaints",
    TAT: "7-10 working days",
    Responding_Officer_Email: "care@junooncapital.com",
    Remedial_Action_Taken: [
      "Customer can lodge a complaint.",
      "Check complaint is related to which department.",
      "Inform the department.",
      "Take appropriate measures to resolve the complaint.",
      "Update the same to the customer.",
    ],
  },
];

const GrievanceRedressal = () => {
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
        <title>Grievance Redressal | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="Junoon Capital Services Private Limited is associated with some notable institutional investors and lenders. They assist in the smooth functioning of the organization by offering the best suitable products for the clients. Our investors and lenders bring the underserved people to the formal banking channel by decreasing their dependency on unorganized lenders."
        />
        <meta
          name="keywords"
          content="loan, fianace, junoon capital, Accredit Tech, CIBIL Authorized Partner, CRIF High Mark, Equifax, Experian"
        />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>

      <Navbar />
      <PageHead
        title="Customer Support & Grievance Redressal"
        badge="Grievance Redressal"
        desc="We are committed to addressing all grievances promptly and fairly. Reach out to us for quick and transparent resolution of any concerns."
      />

      <section>
        <div
          data-aos="fade-down"
          className="w-[90%] mx-auto max-w-[1400px] my-10 max-md:w-[90%]"
        >
          {/* <p className="text-4xl font-semibold mb-3">GRIEVANCE REDRESSAL</p> */}
          <div>
            <h2 className="main-point">1. OBJECTIVE</h2>
            <p className="text-secondary">
              As a service organization, it is our primary responsibility to
              focus on customer service and satisfaction. This document details
              the policy of redressal of customer complaints. The key objective
              of this policy is to ensure the following:
            </p>
            <ul className="list-point">
              <li>
                All concerns/complaints raised by Customers are resolved in an
                effective and timely manner, leading to their satisfaction;
              </li>
              <li>
                Through Customers’ feedback, we are able to improve our
                processes and products;
              </li>
              <li>
                In an event that the Customer is not satisfied with the
                resolution provided to him, he can escalate the issue to higher
                level in the organization.
              </li>
            </ul>

            <p className="text-secondary">
              This document aims to describe internal policy for handling
              Customer complaints. It describes various channels for lodging the
              complaint, obtaining solutions from the concerned department and
              responding Customers with the solution within the committed time
              period.
            </p>

            <p className="sub-point mt-5 head2 text-gray-600">Complaint:</p>
            <p className="text-secondary">
              Complaint is an expression of dissatisfaction or resentment either
              in the form of a representation or allegation made in writing or
              through electronic means or over phone, containing a grievance
              alleging deficiency in:
            </p>
            <ul className="list-point">
              <li>
                Services, products, policies of Junoon capital Services Private
                Limited.
              </li>
              <li>
                Services provided by the outsourcing agencies engaged by Junoon
                Capital Services Private Limited for providing service to the
                customers of Junoon Capital Private Limited
              </li>
              <li>Employee’s behavior,</li>
              <li>
                Maintaining confidentiality/ protection of Customer’s personal
                (including sensitive personal information) and financial
                information,
              </li>
            </ul>
            <p className="text-secondary">
              Complaint is not a request for data modification or inquiry about
              loan products/ schemes, interest rates or other requests which can
              be solved by Customer care
            </p>

            <p className="sub-point mt-5 head2 text-gray-600">Customers:</p>
            <p className="text-secondary">
              Customer means the person who has obtained the loan or finance
              facility from Junoon Capital Services Private Limited.
            </p>
          </div>

          <div>
            <p className="main-point head2">2. PROCEDURE FOR RAISING A COMPLAINT</p>
            <p className="sub-point head2">
              2.1 Complaints may be sent in either of the below mentioned forms:
            </p>
            <ul className="list-point">
              <li>Calling on 9311343335</li>
              <li>In writing through email at: care@junooncapital.com</li>
            </ul>
            <p className="text-secondary">
              Where a Customer visits our offices in Cities where we operate,
              Office Admins shall assist such Customer to raise his/her query
              through official channels mentioned on our website or on our loan
              application “Early Wages” and “InstaPaise”.
            </p>
            <p className="sub-point mt-5 head2">
              2.2 Complaint raising by the Customer
            </p>
            <p className="text-secondary">
              While raising a complaint each complaint should have the following
              information:
            </p>

            <ul className="list-point">
              <li>Customer’s complete name</li>
              <li>Customer’s complete correspondence address</li>
              <li>Registered Email ID</li>
              <li>Registered contact number</li>
              <li>Detail of the complaint</li>
              <li>Other supporting documents (if any)</li>
            </ul>
          </div>

          <div>
            <p className="main-point head2">
              3. PROCEDURE FOR ADDRESSING THE COMPLAINT
            </p>
            <p className="sub-point head2">3.1 Complaints treatment</p>
            <p className="text-secondary">
              First call resolution: All the complaints which can be resolved
              immediately when raised, the response should be provided on the
              same call and close the same.
            </p>
            <p className="text-secondary">
              Resolution post verification: For the complaints which must be
              verified and may need further investigation/support from other
              departments and hence cannot be resolved immediately, Customer
              should be informed about the expected timelines of the closure.
              For these complaints, a formal written communication should be
              given to the concerned department by the authorized person keeping
              GRO in the loop.
            </p>
            <p className="text-secondary">
              Customer care department should always inform the Customer about
              the following:
            </p>

            <ul className="list-point">
              <li>
                Information pertaining to all issues/concerns raised by the
                Customer;
              </li>
              <li>Explanation of final solution provided;</li>
              <li>
                Expected timelines towards closure (where immediate solution
                cannot be provided)
              </li>
              <li>
                Maintain contact at defined intervals/milestones to communicate
                progress on his concern and share reasons for delay/time taken
              </li>
              <li>
                Request for supporting documents/information (where applicable)
                in a clear manner along with the reason for such requirement
              </li>
            </ul>

            <p className="text-secondary">
              The Customer Care Specialist should make limited but reasonable
              attempts to reach the Customer for providing solution to his/ her
              complaint, preferably in the form the complaint was received.
            </p>

            <p className="sub-point mt-5 head2">3.2 Complaint archiving</p>
            <p className="text-secondary">
              After the resolution is provided to the Customer the concerned
              department updates the status of these complaints as closed in our
              system. These complaints reflect in closed complaints bucket which
              can be re-examined at any point of time as and when required.
            </p>

            <p className="sub-point mt-5 head2">
              3.3 TAT for Responding to Complaints
            </p>
            <p className="text-secondary">
              After the resolution is provided to the Customer the concerned
              department updates the status of these complaints as closed in our
              system. These complaints reflect in closed complaints bucket which
              can be re-examined at any point of time as and when required.
            </p>

            <div className="overflow-x-auto mt-6">
              <table className="w-full border border-gray-200 rounded-lg overflow-hidden min-w-[800px]">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      S NO.
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Types Of Complaints
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      TAT
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Responding Officer & Email
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Remedial Action Taken
                    </th>
                  </tr>
                </thead>

                <tbody className="text-sm text-gray-700">
                  {complaints.map((complaint, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-200 even:bg-gray-50 hover:bg-gray-100 transition"
                    >
                      <td className="px-4 py-3">{complaint.S_NO}</td>

                      <td className="px-4 py-3">
                        {complaint.Types_Of_complaints}
                      </td>

                      <td className="px-4 py-3">{complaint.TAT}</td>

                      <td className="px-4 py-3">
                        {Array.isArray(complaint.Responding_Officer_Email)
                          ? complaint.Responding_Officer_Email.join(", ")
                          : complaint.Responding_Officer_Email}
                      </td>

                      <td className="px-4 py-3">
                        <ul className="list-disc ml-4 space-y-1">
                          {complaint.Remedial_Action_Taken.map(
                            (action, idx) => (
                              <li key={idx}>{action}</li>
                            )
                          )}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <p className="main-point head2">4. ESCALATION PROCESS</p>
            <p className="sub-point head2">
              4.1 Escalation Level 1: Grievance Redressal Officer
            </p>
            <p className="text-secondary">
              If the Customer is not satisfied with the resolution or has not
              received any resolution within the committed turnaround time,
              he/she can raise his/her concern by giving background and history
              of the issue, in the following form:
            </p>

            <p className="text-secondary">
              In writing (through hard copy/ letter) to:
            </p>

            <p className="sub-point mt-5 head2 text-gray-600">
              Customer Care, Grievance Redressal Office
            </p>

            <p className="text-secondary">
              Address : Property No. 6, POCKET 3, BLOCK B,
            </p>
            <p className="text-secondary">
              Sector-17, Dwarka, New Delhi, Delhi - 110078
            </p>
            <p className="text-secondary">
              E-mail: grievance@junooncapital.com
            </p>
            <p className="text-secondary">Contact Number: 9311343335</p>

            <p className="sub-point mt-5 head2 text-gray-600">Resolution turnaround time</p>
            <p className="text-secondary">
              Grievance redressal officer’s office will respond within 3 working
              days of receiving the complaint and provide resolution within 30
              working days.
            </p>
            <p className="text-secondary">
              All the Customer complaints have to be resolved within 30 days of
              receipt/escalation.
            </p>
            <p className="text-secondary">
              In order to escalate the complaint to next level, the Customer
              should share the details/copy of his/her recently closed complaint
              with the resolution provided by the concerned department.
            </p>

            <p className="text-secondary head2 text-gray-600 sub-point">Escalation Level 2: Nodal Officer</p>
            <p className="text-secondary">
              Junoon Capital Services Private Limited has appointed Mr. Sachin
              Srivastava as the Nodal Officer.
            </p>

            <p className="text-secondary mt-5 head2">
              <span className="sub-point mt-5 text-gray-600">
                Legal & Compliance Department
              </span>{" "}
              Address: Property No. 6, POCKET 3, BLOCK B,
            </p>
            <p className="text-secondary">
              Sector-17, Dwarka, New Delhi, Delhi - 110078
            </p>
            <p className="text-secondary">
              E-mail: nodal.gro@junooncapital.com
            </p>
            <p className="text-secondary">Contact Number: 9311343335</p>

            <p className="text-secondary">
              In the event that the complaint remains pending at Level 2 for a
              period of more than 7 working days, or if the customer is not
              satisfied with the outcome of Level 2 resolution, the customer can
              contact the Regional Office of the Reserve Bank of India (or via
              RBI’s website https://cms.rbi.org.in).
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default GrievanceRedressal;
