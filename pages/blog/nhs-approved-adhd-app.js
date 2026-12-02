import React from 'react';
import Link from 'next/link';
import { BlogArticle } from '../../src/romi';

// Single source for the visible FAQ block and the FAQPage schema.
const FAQS = [
  {
    q: "Are there any NHS recommended ADHD apps?",
    a: "No. There is no national NHS list of recommended ADHD apps, and the NHS Apps Library has closed. Where an NHS trust offers an app to its own patients, that is a local choice for that service. It does not make the app NHS-approved across England.",
  },
  {
    q: "Is there an app for ADHD?",
    a: "Yes, there are many apps for ADHD, from planners and timers to tools built for clinics. None of them is NHS-approved. The 2025 ADHD Taskforce said the evidence for apps that aim to work as a treatment for ADHD is still limited. Check any app against DTAC, DCB0129, MHRA registration and the DSPT before you recommend it.",
  },
  {
    q: "Is DTAC mandatory for ADHD apps?",
    a: "For NHS-funded care, NHS England expects it. Its guidance says care providers and commissioners should request the DTAC form when they acquire a digital health tool, including tools they make available to patients. For fully private clinics, DTAC is still the quickest way to check a supplier.",
  },
  {
    q: "Do private ADHD clinics need to follow DCB0160?",
    a: "If a clinic offers patients a digital tool as part of NHS-funded care, such as Right to Choose, DCB0160 is likely to apply. For fully private care, NHS England’s guidance says the legal duty does not apply, but it strongly recommends the standard. Clinics with both NHS and private patients will usually find it simpler to follow DCB0160 for everyone.",
  },
  {
    q: "What is the difference between a Class I and a Class IIa medical device?",
    a: "Class I is the lowest risk class. The maker can self-certify that the device meets the rules, then register it with the MHRA. Class IIa and higher need an independent approved body to assess the device. Neither class means the MHRA has approved the app.",
  },
  {
    q: "Does NICE recommend any ADHD apps?",
    a: "No. NICE’s ADHD guideline suggests apps, alarms and other visual reminders to help people take their medication, but it names no app. NICE’s digital guidance for ADHD covers tools for assessing ADHD. In 2025 the ADHD Taskforce asked NICE to scope an early value assessment of digital products for managing ADHD.",
  },
];

const NhsApprovedAdhdAppBlog = () => {
  return (
    <BlogArticle
      title="Is There an NHS-Approved ADHD App? What Clinics Should Check"
      description="No. There is no NHS-approved ADHD app list. Here is what UK ADHD clinics should check before recommending an app: DTAC, DCB0129, DCB0160, MHRA and DSPT."
      slug="nhs-approved-adhd-app"
      keywords="nhs approved adhd app, nhs recommended adhd apps, is there an nhs approved adhd app, adhd app nhs, is there an app for adhd, adhd digital therapeutics, dtac, digital technology assessment criteria, dcb0129, dcb0129 requirements, dcb0129 nhs, dcb0160, dcb0160 clinic, clinical safety officer, mhra medical device registration, mhra class i software, software as a medical device, dspt, data security and protection toolkit, nice evidence standards framework, cyber essentials, ico registration, adhd clinic digital tool checklist"
      ogTitle="Is There an NHS-Approved ADHD App? A 15-Question Checklist for Clinics"
      ogDescription="There is no NHS list of approved ADHD apps. Here is what DTAC, DCB0129, DCB0160, MHRA and the DSPT mean, and 15 questions to ask any supplier."
      heading="Is There an NHS-Approved ADHD App? What ADHD Clinics Should Check"
      category="For ADHD Clinics"
      date="Dec. 2, 2026"
      datePublished="2026-12-02"
      readingTime="10 min read"
      heroImage="https://images.pexels.com/photos/8293635/pexels-photo-8293635.jpeg?auto=compress&cs=tinysrgb&w=1200"
      faqs={FAQS}
    >
      <div className="blog-content">
              {/* TL;DR Section */}
              <div className="bg-blue-100 border-l-4 border-blue-500 p-6 mb-8">
                <h2 className="text-xl font-bold mb-3 text-gray-900">Key Takeaways</h2>
                <ul className="list-disc ml-5 space-y-2 text-gray-800">
                  <li>There is no NHS-approved ADHD app, and no national list of NHS recommended ADHD apps</li>
                  <li>What the NHS has is a set of standards: DTAC, DCB0129, MHRA registration, the DSPT, Cyber Essentials and ICO registration</li>
                  <li>If your clinic offers patients a digital tool as part of NHS-funded care, including Right to Choose, DCB0160 puts a clinical safety duty on your clinic too</li>
                  <li>MHRA registration is not approval, and the MHRA says so in its own guidance</li>
                  <li>Take our 15-question checklist into any supplier call, and ask for the documents behind each answer</li>
                </ul>
              </div>

              <p className="lead blog-body italic">
                Is there an NHS-approved ADHD app? No. As of 2 December 2026, there is no NHS-approved ADHD app and no national list of NHS recommended ADHD apps. What the NHS does have is a set of standards. The main one is DTAC, which is the NHS&apos;s standard checklist for digital health tools. A safe ADHD app is one that can show you, in writing, that it meets these standards.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Why Should ADHD Clinics Check an App Before Recommending It?</h2>
              <p className="blog-body">
                Because NHS England expects care providers that recommend a digital health tool to check it first. Its DTAC guidance says care providers and commissioners &quot;must ensure any digital health technology (DHT) products they use or recommend for use meet all national standards and requirements&quot;.
              </p>
              <br />
              <br />
              <p className="blog-body">
                I talk to ADHD clinics every week, and most of them want to do more for patients after diagnosis. Patients had a need that brought them to the clinic in the first place, and that need doesn&apos;t go away. ADHD shows up in <Link href="/blog/how-adhd-affects-every-part-of-your-life" className="text-blue-600 hover:underline">every part of daily life</Link>, so a good app can be part of <Link href="/blog/post-diagnostic-support-for-adhd" className="text-blue-600 hover:underline">post-diagnostic support for ADHD</Link>. It has to be safe first.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Is There an NHS-Approved ADHD App?</h2>
              <p className="blog-body">
                No. There is no NHS-approved ADHD app, and no national NHS list of recommended ADHD apps. Last checked: 2 December 2026.
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>The NHS Apps Library has closed.</strong> The NHS website used to list recommended apps. Its old Apps Library page now says &quot;The NHS Apps Library has closed&quot;.</li>
                <li><strong>The NHS website does not recommend an ADHD app.</strong> The NHS page on <a href="https://www.nhs.uk/conditions/adhd-adults/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ADHD in adults</a> suggests no app.</li>
                <li><strong>NICE has not recommended an app for managing ADHD.</strong> The <a href="https://www.nice.org.uk/guidance/ng87/chapter/Recommendations" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">NICE ADHD guideline</a> mentions apps as one kind of reminder to take medication, but names none. NICE&apos;s <a href="https://www.nice.org.uk/guidance/htg729" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">digital guidance for ADHD</a> covers tools for assessing ADHD.</li>
                <li><strong>An assessment has been asked for, but not done.</strong> In 2025 the <a href="https://www.england.nhs.uk/long-read/report-of-the-independent-adhd-taskforce-part-1/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">independent ADHD Taskforce</a> said NICE &quot;should scope an early value assessment (EVA) of digital products delivering improved outcomes and efficiencies for ADHD management and treatment&quot;. It also said &quot;the evidence-base for therapeutic DHIs for people with ADHD is limited&quot;. NICE&apos;s list of ADHD guidance shows no such assessment yet.</li>
              </ul>
              <br />
              <p className="blog-body">
                Where an NHS trust offers an app to its own patients, that is a local choice. It does not make the app NHS-approved across England. If an app calls itself NHS-approved, ask which document backs that up. The useful question is simpler. Does this app meet the NHS standards, and can the supplier prove it?
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Should a Clinic Check Before Recommending an ADHD App?</h2>
              <p className="blog-body">
                Check five areas: regulation, clinical safety, data and privacy, evidence, and how the tool works for your clinic. Here are 15 questions to ask any supplier, with what a good answer looks like. Last checked: 2 December 2026.
              </p>
              <div className="relative overflow-x-auto my-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr>
                      <th scope="col" className="px-4 py-3">#</th>
                      <th scope="col" className="px-4 py-3">Question to ask the supplier</th>
                      <th scope="col" className="px-4 py-3">What a good answer looks like</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={3} className="px-4 py-3"><strong>Regulation</strong></td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">1</td>
                      <td className="px-4 py-3">Is the app a medical device, and is it registered with the MHRA?</td>
                      <td className="px-4 py-3">A clear yes or no, with the reason. If yes, the device class and an entry on the MHRA public register.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">2</td>
                      <td className="px-4 py-3">Can you send us your completed DTAC form?</td>
                      <td className="px-4 py-3">Yes, on the form NHS England updated in February 2026, with every section filled in.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">3</td>
                      <td className="px-4 py-3">Are you registered with the ICO?</td>
                      <td className="px-4 py-3">Yes, with a number you can look up on the ICO register.</td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="px-4 py-3"><strong>Clinical safety</strong></td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">4</td>
                      <td className="px-4 py-3">Can we see your DCB0129 clinical safety case report and hazard log?</td>
                      <td className="px-4 py-3">Yes. Both are signed off by a named Clinical Safety Officer who is a registered clinician.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">5</td>
                      <td className="px-4 py-3">What does the app do if a patient says they are in crisis, and who acts?</td>
                      <td className="px-4 py-3">It shows urgent help straight away, such as 999, NHS 111 or Samaritans. The supplier says in writing whether anyone watches in real time.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">6</td>
                      <td className="px-4 py-3">How is AI used, and what is it never used for?</td>
                      <td className="px-4 py-3">A plain list. AI never makes a diagnosis, never changes treatment, and is never the sole response to someone at risk.</td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="px-4 py-3"><strong>Data and privacy</strong></td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">7</td>
                      <td className="px-4 py-3">What is your DSPT status this year?</td>
                      <td className="px-4 py-3">&quot;Standards Met&quot; for the current year, which you can check on the DSPT website.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">8</td>
                      <td className="px-4 py-3">Do you hold Cyber Essentials?</td>
                      <td className="px-4 py-3">Yes, with a certificate and an expiry date you can see.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">9</td>
                      <td className="px-4 py-3">Where is patient data stored, and who can see it?</td>
                      <td className="px-4 py-3">A named country and hosting provider, a data protection impact assessment (DPIA) you can read, and no AI training on patient data without consent.</td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="px-4 py-3"><strong>Evidence</strong></td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">10</td>
                      <td className="px-4 py-3">Which NICE evidence tier is the app in?</td>
                      <td className="px-4 py-3">A clear tier, with evidence that matches it.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">11</td>
                      <td className="px-4 py-3">What outcomes does the app measure, and how?</td>
                      <td className="px-4 py-3">Recognised questions, such as the ASRS for ADHD symptoms, collected between appointments and labelled as self-reported.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">12</td>
                      <td className="px-4 py-3">What does your evidence not show yet?</td>
                      <td className="px-4 py-3">An honest answer, and a plan to fill the gap.</td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="px-4 py-3"><strong>How it works for your clinic</strong></td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">13</td>
                      <td className="px-4 py-3">Will you support our own DCB0160 safety work?</td>
                      <td className="px-4 py-3">Yes. They share their safety documents and help your Clinical Safety Officer write yours.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">14</td>
                      <td className="px-4 py-3">Do patients choose whether to share their data with us, and what do we see?</td>
                      <td className="px-4 py-3">Patients opt in and can stop at any time. You see what patients entered, with no AI summary you cannot check.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">15</td>
                      <td className="px-4 py-3">How much clinician time will this take each week?</td>
                      <td className="px-4 py-3">A clear number, in writing, before you start.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <br />
              <h2 className="blog-subheader">What Is DTAC?</h2>
              <p className="blog-body">
                DTAC is the Digital Technology Assessment Criteria, NHS England&apos;s standard way to check a digital health tool. NHS England calls it &quot;an assessment framework for care commissioners and providers to use when assuring digital health technology (DHT) products&quot;. It covers clinical safety, data protection, technical security, interoperability, and usability and accessibility.
              </p>
              <br />
              <br />
              <p className="blog-body">
                DTAC works through a form. The supplier fills it in, and the buyer checks it. The <a href="https://digital.nhs.uk/services/digital-technology-assessment-criteria-dtac/how-dtac-works" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DTAC guidance</a> says providers &quot;should request the DTAC form when acquiring a DHT&quot;. In February 2026 NHS England <a href="https://digital.nhs.uk/services/digital-technology-assessment-criteria-dtac" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">brought in a shorter form</a>, and the previous version &quot;should not be used from 6 April 2026 onwards&quot;. So check the date on any DTAC form you receive.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is DCB0129?</h2>
              <p className="blog-body">
                DCB0129 is the NHS clinical safety standard for the company that makes a health IT system, such as an app. The <a href="https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">official DCB0129 page</a> says it helps manufacturers &quot;evidence the clinical safety of their products&quot;. A supplier that meets DCB0129 should be able to show you three things:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>A Clinical Safety Officer.</strong> A registered clinician who knows clinical risk management and signs off the safety work.</li>
                <li><strong>A hazard log.</strong> A list of the ways the tool could cause harm, and what controls each risk.</li>
                <li><strong>A clinical safety case report.</strong> The supplier&apos;s written case that the tool is safe enough to use, with the evidence.</li>
              </ul>
              <br />
              <h2 className="blog-subheader">What Is DCB0160, and Does It Apply to Your Clinic?</h2>
              <p className="blog-body">
                DCB0160 is the matching clinical safety standard for the organisation that deploys and uses a health IT system. If your clinic gives patients an app as part of NHS-funded care, that organisation is your clinic. Many clinics do not know this duty applies to them.
              </p>
              <br />
              <br />
              <p className="blog-body">
                NHS England&apos;s guidance on <a href="https://digital.nhs.uk/services/clinical-safety/applicability-of-dcb-0129-and-dcb-0160/step-by-step-guidance" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">when the standards apply</a> says a digital product &quot;deployed in a publicly commissioned care service&quot; is in scope. Right to Choose is NHS-funded, so a Right to Choose clinic that offers patients a digital tool is likely to be in scope. For fully private care, the guidance still strongly recommends both standards. The <a href="https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/dcb0160-clinical-risk-management-its-application-in-the-deployment-and-use-of-health-it-systems" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DCB0160 standard</a> asks the clinic to:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Name a Clinical Safety Officer.</strong> This must be &quot;a suitably qualified and experienced clinician&quot; with current professional registration.</li>
                <li><strong>Keep its own safety file.</strong> That means a hazard log, a clinical safety case report and a log of safety incidents.</li>
                <li><strong>Sign off the risk.</strong> Senior management authorises the deployment and accepts any clinical risk that remains.</li>
                <li><strong>Check the supplier.</strong> The clinic must make sure the supplier and its system comply with DCB0129. That is question 4 in the checklist.</li>
              </ul>
              <br />
              <p className="blog-body">
                NHS England <a href="https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/review-of-digital-clinical-safety-standards-dcb0129-and-dcb0160" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">consulted on updating both standards</a> from 29 June to 11 September 2026. Until new versions come out, the current ones apply. Last checked: 2 December 2026. This is general information, not legal advice.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Does MHRA Registration Mean an App Is Approved?</h2>
              <p className="blog-body">
                No. MHRA registration means the maker has told the regulator about its medical device. The MHRA&apos;s <a href="https://www.gov.uk/guidance/register-medical-devices-to-place-on-the-market" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">registration guidance</a> says registration &quot;does not represent any form of accreditation, certification, approval or endorsement by the MHRA&quot;.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Whether an ADHD app is a medical device depends on its intended purpose. The MHRA&apos;s guidance on <a href="https://www.gov.uk/government/publications/digital-mental-health-technology-qualification-and-classification" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">digital mental health technology</a> explains how to decide. It also says Class I &quot;is for the lowest risk medical devices, which manufacturers can self-certify before putting them on the market&quot;. Class IIa and above need an independent approved body to assess them. Registered devices appear on the MHRA&apos;s public register, called PARD. Ask for the device class and the intended purpose, then check the supplier&apos;s marketing matches it.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is the DSPT?</h2>
              <p className="blog-body">
                The DSPT is the Data Security and Protection Toolkit, the NHS&apos;s yearly self-assessment of how an organisation protects data. The <a href="https://www.dsptoolkit.nhs.uk/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DSPT website</a> says all organisations with access to NHS patient data and systems must use it. So if your clinic sees NHS-funded patients, it is likely to need its own DSPT too.
              </p>
              <br />
              <br />
              <p className="blog-body">
                To check a supplier, use the <a href="https://www.dsptoolkit.nhs.uk/OrganisationSearch" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DSPT organisation search</a> and look at the current year. You want &quot;Standards Met&quot;. &quot;Approaching Standards&quot; or &quot;Standards Not Met&quot; means there is still work to do.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Are Cyber Essentials and ICO Registration?</h2>
              <p className="blog-body">
                Cyber Essentials is a government-backed cyber security scheme, and ICO registration shows a company has paid the UK data protection fee. The NCSC calls <a href="https://www.ncsc.gov.uk/cyberessentials/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Cyber Essentials</a> &quot;the minimum standard of cyber security recommended by the Government for organisations of all sizes&quot;. The <a href="https://ico.org.uk/for-organisations/data-protection-fee/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ICO</a> says organisations that use personal information &quot;need to pay a data protection fee, unless they are exempt&quot;. You can look suppliers up on the <a href="https://ico.org.uk/ESDWebPages/Search" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ICO register</a>. Both show the basics are in place. Neither one proves an app is clinically safe.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is the NICE Evidence Standards Framework?</h2>
              <p className="blog-body">
                The NICE evidence standards framework sets out how much evidence a digital health tool needs, based on what the tool does. NICE says &quot;the evidence level needed for each tier is proportionate to the potential risk to service users&quot;.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Under the <a href="https://www.nice.org.uk/corporate/ecd7/chapter/section-b-classification-of-digital-health-technologies" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">NICE classification</a>, tools that only hold information for the patient need the least evidence. Tools that share data with the care team, or that aim to treat a condition, need more. Ask the supplier which tier they place themselves in, and why. Look for outcomes in daily life as well as symptom scores. Here is <Link href="/blog/adhd-diagnosis-not-symptom-reduction" className="text-blue-600 hover:underline">why the goal is a better life, beyond fewer symptoms</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Does the Fonagy Review Say About Digital Tools?</h2>
              <p className="blog-body">
                The Fonagy review recommends that digital tools meet the same evidence standards as any other care. The <a href="https://www.gov.uk/government/publications/independent-review-into-mental-health-conditions-adhd-and-autism-final-report" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">final report</a> says: &quot;Digital tools should be endorsed only where they meet the NICE Evidence Standards Framework and DTAC requirements, with MHRA regulation where appropriate&quot; (page 430). It also calls on government to &quot;Ensure consistent quality standards across NHS, independent, voluntary and digital providers&quot; (page 444).
              </p>
              <br />
              <br />
              <p className="blog-body">
                These are recommendations, not rules in force. But they show which way things are heading. For CQC regulation and the April 2027 tariff, read <Link href="/blog/fonagy-review-cqc-adhd-tariff" className="text-blue-600 hover:underline">our plain-English guide to the Fonagy review</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Clinical Safety Questions Should a Clinic Ask?</h2>
              <p className="blog-body">
                Five clinical safety questions matter most for an ADHD app:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Crisis signposting.</strong> Ask to see what a patient sees if they type that they want to harm themselves.</li>
                <li><strong>Who acts on a patient in distress.</strong> Ask whether anyone watches in real time. If not, agree in writing who does what, and tell patients.</li>
                <li><strong>Consent to share with the clinic.</strong> Patients should choose what your clinic sees, and be able to change their mind.</li>
                <li><strong>How AI is used.</strong> The Fonagy review says &quot;AI should never be the sole response to someone at risk&quot; (page 431). Ask what a person checks.</li>
                <li><strong>Where data is stored.</strong> Ask for the country, the hosting provider and the DPIA.</li>
              </ul>
              <br />
              <h2 className="blog-subheader">Where Does Romi Fit?</h2>
              <p className="blog-body">
                Romi is a worked example of a supplier answering the checklist. At its core, Romi is an executive function assistant, built to help adults with ADHD function better and feel better, every day.
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Regulation and safety.</strong> Romi is registered with the MHRA as a Class I medical device. It meets the NHS standards for clinical safety (DCB0129), digital health technology (DTAC) and data security (DSPT). It also holds Cyber Essentials certification and is registered with the ICO.</li>
                <li><strong>Consent and AI.</strong> Patients choose whether to share their data with your clinic. Nothing is interpreted by AI: you see what patients entered.</li>
                <li><strong>Outcome data between appointments.</strong> Romi collects ADHD symptom check-ins using ASRS questions, plus mood, sleep, focus, anxiety and whether medication was taken. <Link href="/blog/adhd-and-medication" className="text-blue-600 hover:underline">Medication works better with support around it</Link>.</li>
                <li><strong>Daily help with no extra workload.</strong> Romi helps with planning the day, <Link href="/blog/why-adhd-task-breakdown-works" className="text-blue-600 hover:underline">starting tasks</Link>, routines, sleep and overwhelm, at any hour. It works without adding a minute of clinician time, for a fraction of the cost of coaching.</li>
              </ul>
              <br />
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 my-8 shadow-md">
                <p className="blog-body text-lg leading-relaxed">
                  <strong>Choosing a digital tool for your patients?</strong> See <Link href="/romiforclinics" className="text-blue-600 hover:underline font-semibold">how Romi works for ADHD clinics</Link> and book a 20-minute call. Bring the 15 questions, and we will answer every one.
                </p>
              </div>
              <br />

              <h2 className="blog-subheader">Frequently Asked Questions</h2>

              {FAQS.map((f) => (
                <React.Fragment key={f.q}>
                  <h3 className="blog-subheader" style={{ fontSize: '1.25rem' }}>{f.q}</h3>
                  <p className="blog-body">{f.a}</p>
                  <br />
                  <br />
                </React.Fragment>
              ))}

              <p className="blog-body">
                By Josh Budd | Founder @ <b>Romi</b>
              </p>
      </div>
    </BlogArticle>
  );
};

export default NhsApprovedAdhdAppBlog;
