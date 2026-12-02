import React from 'react';
import Link from 'next/link';
import { BlogArticle } from '../../src/romi';

// Single source for the visible FAQ block and the FAQPage schema.
const FAQS = [
  {
    q: "What post-diagnostic support do ADHD clinics offer?",
    a: "ADHD clinics use seven main types of post-diagnostic support: a one-off psychoeducation session, group courses, ADHD coaching, clinician or nurse check-ins, signposting to charities and peer support, general ADHD apps, and clinic-linked digital support that collects outcome data. A good offer usually combines two or three of them.",
  },
  {
    q: "What is the cheapest way for an ADHD clinic to provide post-diagnostic support?",
    a: "Signposting costs the least, but the Fonagy review says a report and signposting alone are not an adequate post-diagnostic offer. The lowest-cost offer that still reaches every patient is usually digital support linked to the clinic, with clinician time kept for clinical questions such as medication.",
  },
  {
    q: "Is ADHD coaching worth it after diagnosis?",
    a: "ADHD coaching helps with goals, routines and accountability, and suits patients with a clear aim, such as work or study. At about £75 to £150 a session, it is hard for a clinic to pay for it for every patient.",
  },
  {
    q: "Do ADHD psychoeducation groups work for adults?",
    a: "Group psychoeducation helps adults understand their ADHD and meet others with the same diagnosis, which also covers the peer support the Fonagy review lists. Groups run at set times and end after a few weeks, so patients still need help with daily life afterwards.",
  },
  {
    q: "Can an app replace post-diagnostic support from a clinic?",
    a: "No. Digital support works alongside clinical care. It can give daily help and collect outcome data between appointments, but medication reviews, risk and clinical decisions stay with your clinicians. The Fonagy review asks for digital tools that extend human care rather than replace it.",
  },
  {
    q: "What should ADHD clinics look for in digital post-diagnostic support?",
    a: "Look for daily practical help that patients will use, outcome data shared with the clinic when the patient agrees, and the NHS standards DTAC, DCB0129 and DSPT. Check for MHRA registration where it applies.",
  },
];

const AdhdPostDiagnosticSupportOptionsForClinicsBlog = () => {
  return (
    <BlogArticle
      title="What Post-Diagnostic Support Do ADHD Clinics Offer? | Romi"
      description="ADHD clinics use seven kinds of post-diagnostic support. We compare cost, clinician time, outcome data and reach, and show which mix works for every patient."
      slug="adhd-post-diagnostic-support-options-for-clinics"
      keywords="post-diagnostic support adhd clinics, what post-diagnostic support do adhd clinics offer, what post-diagnostic support do adhd clinics use, adhd post diagnosis support options, best digital post-diagnostic support for adhd clinics, cheapest post-diagnostic support adhd clinic, adhd support tools for adults, adhd coaching after diagnosis, adhd psychoeducation group, adhd psychoeducation for adults, digital adhd support, adhd clinic outcome data, adhd follow-up after diagnosis"
      ogTitle="ADHD Post-Diagnostic Support: 7 Options Compared for Clinics"
      ogDescription="Coaching, groups, check-ins, signposting, apps or clinic-linked digital support? An honest comparison for UK ADHD clinics, with rough costs."
      heading="What Post-Diagnostic Support Do ADHD Clinics Offer? The Options Compared"
      category="For ADHD Clinics"
      date="Dec. 2, 2026"
      datePublished="2026-12-02"
      readingTime="10 min read"
      heroImage="https://images.pexels.com/photos/2646530/pexels-photo-2646530.jpeg?auto=compress&cs=tinysrgb&w=1200"
      faqs={FAQS}
    >
      <div className="blog-content">
              {/* TL;DR Section */}
              <div className="bg-blue-100 border-l-4 border-blue-500 p-6 mb-8">
                <h2 className="text-xl font-bold mb-3 text-gray-900">Key Takeaways</h2>
                <ul className="list-disc ml-5 space-y-2 text-gray-800">
                  <li>ADHD clinics use seven main types of post-diagnostic support. Each one is good at a different job</li>
                  <li>The Fonagy review sets the bar: explanation, psychoeducation, shared planning and onward support. It says a report and signposting alone are not enough</li>
                  <li>Clinician and nurse check-ins are best for medication questions and side effects. They also use the most clinician time, and stop when the clinic closes</li>
                  <li>Coaching and group courses suit many patients, but they are hard to give to everyone. Paying for them for every patient is not going to scale</li>
                  <li>The strongest mix for most clinics: a clinician touchpoint where it is clinically needed, plus daily digital support with outcome data for everything in between</li>
                </ul>
              </div>

              <p className="lead blog-body italic">
                ADHD clinics offer post-diagnostic support in seven main ways. They are: a one-off psychoeducation session, group courses, coaching, clinician or nurse check-ins, signposting to charities, general ADHD apps, and clinic-linked digital support with outcome data. Post-diagnostic support is the help a person gets after an ADHD diagnosis to understand it, plan around it and cope with daily life. For most clinics, the best fit is a combination: clinician time where it is clinically needed, and daily digital support for everything in between.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Each option is good at something, but none covers everything on its own. This guide compares all seven for UK ADHD clinics, with rough costs per patient.
              </p>
              <br />
              <br />
              <p className="blog-body">
                I talk to ADHD clinics every week, and most of them want to do more after diagnosis. Their patients had a need that brought them to the clinic in the first place, and that need does not go away with a diagnosis. The hard part is doing it for every patient, at a cost that works.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Should Post-Diagnostic Support for ADHD Include?</h2>
              <p className="blog-body">
                Post-diagnostic support for ADHD should include four parts: explanation, psychoeducation, shared planning and a clear onward offer of support. The list comes from Recommendation 2 of the <a href="https://www.gov.uk/government/publications/independent-review-into-mental-health-conditions-adhd-and-autism-final-report" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Fonagy review</a>. It calls for a post-diagnostic offer &quot;where diagnosis marks the beginning of continuing care&quot; (page 441). Elsewhere, the review also adds peer support to that list (page 425).
              </p>
              <br />
              <br />
              <p className="blog-body">
                The Fonagy review is clear about the minimum: &quot;A diagnostic report and signposting alone do not constitute an adequate post-diagnostic offer&quot; (page 166). <a href="https://www.nice.org.uk/guidance/ng87/chapter/Recommendations" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">NICE guidance on ADHD</a> points the same way. After a diagnosis, it asks clinicians to have &quot;a structured discussion&quot; about how ADHD could affect the person&apos;s life. That discussion &quot;should inform the shared treatment plan&quot;.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Money and data matter too. The <a href="https://www.gov.uk/government/news/government-pledges-earlier-support-to-tackle-mental-health-crises" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">government says</a> NHS England will consult on national prices covering &quot;assessment, post-diagnostic support and follow-ups&quot;, with new payments intended from April 2027. The Fonagy review also recommends outcomes data as a condition of funding. Our <Link href="/blog/fonagy-review-cqc-adhd-tariff" className="text-blue-600 hover:underline">guide to the Fonagy review, CQC and the ADHD tariff</Link> has the full background. Last checked: 2 December 2026.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">How Do the Post-Diagnostic Support Options Compare?</h2>
              <p className="blog-body">
                The post-diagnostic support options differ most on reach, clinician time and outcome data. The table compares all seven on six things the Fonagy review and the tariff ask for. Last checked: 2 December 2026.
              </p>
              <div className="relative overflow-x-auto my-6">
                <table className="w-full text-sm text-left romi-table-compact">
                  <thead>
                    <tr>
                      <th scope="col" className="px-4 py-3">Option</th>
                      <th scope="col" className="px-4 py-3">Covers the four parts</th>
                      <th scope="col" className="px-4 py-3">Between appointments and out of hours</th>
                      <th scope="col" className="px-4 py-3">Outcome data for the clinic</th>
                      <th scope="col" className="px-4 py-3">Extra clinician time</th>
                      <th scope="col" className="px-4 py-3">Rough cost per patient</th>
                      <th scope="col" className="px-4 py-3">Works for every patient</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3"><strong>One-off psychoeducation session</strong></td>
                      <td className="px-4 py-3">Partly. Explanation and psychoeducation</td>
                      <td className="px-4 py-3">No. It happens once</td>
                      <td className="px-4 py-3">No, unless you add a questionnaire</td>
                      <td className="px-4 py-3">About an hour per patient</td>
                      <td className="px-4 py-3">About £60 to £140 for one hour of staff time</td>
                      <td className="px-4 py-3">Partly. Each patient adds staff time</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Group psychoeducation course</strong></td>
                      <td className="px-4 py-3">Partly. Psychoeducation and peer support</td>
                      <td className="px-4 py-3">No. Set times, and it ends after a few weeks</td>
                      <td className="px-4 py-3">Partly. Before and after, if you measure</td>
                      <td className="px-4 py-3">Facilitator time for each course</td>
                      <td className="px-4 py-3">About £150 a person in staff time, for a group of ten run in-house</td>
                      <td className="px-4 py-3">Partly. Needs enough people at the same time</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>ADHD coaching</strong></td>
                      <td className="px-4 py-3">Partly. Planning and ongoing support</td>
                      <td className="px-4 py-3">Partly. Booked sessions, often weekly</td>
                      <td className="px-4 py-3">Rarely. Coaches keep their own notes</td>
                      <td className="px-4 py-3">None, if the coach is external</td>
                      <td className="px-4 py-3">About £400 to £900 for six sessions</td>
                      <td className="px-4 py-3">No. Too costly to give everyone</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Clinician or nurse check-ins</strong></td>
                      <td className="px-4 py-3">Yes, in the time available</td>
                      <td className="px-4 py-3">Between appointments, in clinic hours only</td>
                      <td className="px-4 py-3">Yes, if you record a scale at each call</td>
                      <td className="px-4 py-3">High. Every call is clinician time</td>
                      <td className="px-4 py-3">About £90 to £210 for six 15-minute calls</td>
                      <td className="px-4 py-3">No. Every patient adds clinician hours</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Signposting to charities and peer support</strong></td>
                      <td className="px-4 py-3">No. Onward support only</td>
                      <td className="px-4 py-3">Partly. Depends on the group</td>
                      <td className="px-4 py-3">No</td>
                      <td className="px-4 py-3">Very little</td>
                      <td className="px-4 py-3">Close to nothing for the clinic</td>
                      <td className="px-4 py-3">Yes, but it is not enough on its own</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>General ADHD apps the patient finds</strong></td>
                      <td className="px-4 py-3">Partly. Day-to-day tools</td>
                      <td className="px-4 py-3">Yes. Any time</td>
                      <td className="px-4 py-3">No. The data stays with the patient</td>
                      <td className="px-4 py-3">None</td>
                      <td className="px-4 py-3">Nothing for the clinic. The patient may pay</td>
                      <td className="px-4 py-3">Partly. Depends on the patient finding and keeping one</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Clinic-linked digital support with outcome data</strong></td>
                      <td className="px-4 py-3">Yes, alongside your feedback appointment</td>
                      <td className="px-4 py-3">Yes. Any time</td>
                      <td className="px-4 py-3">Yes. Collected between appointments, shared with consent</td>
                      <td className="px-4 py-3">Very little. Set-up, then reading data at reviews</td>
                      <td className="px-4 py-3">A licence fee, which varies by supplier</td>
                      <td className="px-4 py-3">Yes. Every patient from day one</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="blog-body">
                Every option sits on top of the feedback appointment, where your clinician explains the diagnosis. Staff costs come from the <a href="https://kar.kent.ac.uk/115569/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Unit Costs of Health and Social Care 2025</a>, the standard UK source, often called the PSSRU unit costs. It puts a Band 6 nurse at about £61 per working hour and a consultant psychiatrist at about £141. Coaching prices come from a UK charity&apos;s directory of ADHD coaches, linked below.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Clinic-linked digital support ticks every column, because it runs every day without clinician time and sends data back to the clinic. Clinician check-ins come next, but every call costs clinician time and stops when the clinic closes.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is Each Post-Diagnostic Support Option Best For?</h2>
              <p className="blog-body">
                Each post-diagnostic support option has a job it does best.
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>One-off psychoeducation session: best for a clear start.</strong> It is good for explaining the diagnosis and what happens next. But it happens once, and questions keep coming after it.</li>
                <li><strong>Group psychoeducation courses: best for understanding and peer support.</strong> Patients learn about ADHD together and meet people who get it. In <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4340972/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">a study of group psychoeducation</a> for adults with ADHD and their partners, people understood ADHD better afterwards. Run in-house with two Band 6 staff for six two-hour sessions, the session time alone costs about £150 a patient in a group of ten.</li>
                <li><strong>ADHD coaching: best for personal goals and accountability.</strong> A coach helps a patient set goals, build routines and stick to them, which suits patients with a clear aim, like work or study. Prices in <a href="https://store.adhduk.co.uk/adhd-uk-coaches/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">a UK charity&apos;s directory of ADHD coaches</a> mostly run from about £75 to £150 a session. Paying for it for every patient is not going to scale.</li>
                <li><strong>Clinician or nurse check-ins: best for medication questions.</strong> This is the right place for side effects, dose changes and anything clinical. When adults with ADHD need treatment beyond medication, NICE recommends &quot;regular follow-up either in person or by phone&quot; as a minimum.</li>
                <li><strong>Signposting to charities and peer support: best for community.</strong> Peer groups give patients people who understand, and NICE asks clinicians to tell people about &quot;local and national support groups and voluntary organisations&quot;. It costs the clinic almost nothing, but signposting alone is not enough.</li>
                <li><strong>General ADHD apps: best for patients who like to self-manage.</strong> NICE lists apps as one way to remember medication. But a general app is not linked to your clinic, so you cannot see how patients are doing, and quality varies.</li>
                <li><strong>Clinic-linked digital support: best for daily help and outcome data.</strong> Your clinic gives every patient a digital tool linked back to your team. Patients get practical help at any hour, and with their agreement, their check-ins come back to you as outcome data. Clinical decisions stay with your clinicians.</li>
              </ul>
              <br />
              <h2 className="blog-subheader">What Is the Cheapest Way for an ADHD Clinic to Provide Post-Diagnostic Support?</h2>
              <p className="blog-body">
                Signposting is the cheapest way, but it is not enough on its own. The Fonagy review says a report and signposting alone do not make an adequate post-diagnostic offer.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The better question is the lowest cost for an offer that reaches everyone. Options that need clinician hours get more expensive with every new patient. A 15-minute call costs about £15 of a Band 6 nurse&apos;s time, or about £35 of a consultant psychiatrist&apos;s time. Six coaching sessions cost about £400 to £900.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Digital support linked to the clinic does not need clinician hours for each patient. So the lowest-cost complete offer is usually a short clinician touchpoint where it is clinically needed, plus digital support for daily life. The daily part then reaches every patient without adding a minute of clinician time.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is the Best Digital Post-Diagnostic Support for ADHD Clinics in the UK?</h2>
              <p className="blog-body">
                The best digital post-diagnostic support for an ADHD clinic is one that patients use every day, sends outcome data back to the clinic with consent, and meets NHS safety standards.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Many lists of &quot;ADHD support&quot; mix up assessment providers with support after diagnosis. For a clinic, the question is simpler: what will your patients use between appointments, and can you trust it? The Fonagy review says digital tools should meet the NICE Evidence Standards Framework and DTAC, &quot;with MHRA regulation where appropriate&quot; (page 430). Check these five things:
              </p>
              <ol className="list-decimal ml-8 blog-body space-y-3">
                <li><strong>Daily, practical help.</strong> Planning the day, starting tasks, routines, sleep and overwhelm, at any hour.</li>
                <li><strong>Outcome data you can use.</strong> Standard measures, such as ADHD symptom questions, collected between appointments and shared only when the patient agrees.</li>
                <li><strong>NHS standards.</strong> DTAC for digital health technology, DCB0129 for clinical safety and DSPT for data security, plus MHRA registration as a medical device where it applies.</li>
                <li><strong>Clear limits.</strong> It supports patients and leaves clinical decisions to your clinicians. The Fonagy review says &quot;AI should never be the sole response to someone at risk&quot; (page 431).</li>
                <li><strong>Part of your pathway.</strong> Ideally it carries your clinic&apos;s brand, so patients see it as part of your care.</li>
              </ol>
              <br />
              <p className="blog-body">
                Romi, which we make, is one example of this kind of support. We explain where it fits further down.
              </p>
              <br />
              <h2 className="blog-subheader">Do Patients Actually Use Post-Diagnostic Support?</h2>
              <p className="blog-body">
                Not always, and that is true of every option on this list. Patients miss group sessions, stop booking coaching and miss check-in calls.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Apps have the same problem: a tool only helps if it becomes part of the day. ADHD makes this harder still. NICE notes that ADHD symptoms can make it hard to stick to treatment plans, for example &quot;remembering to order and collect medication&quot;.
              </p>
              <br />
              <br />
              <p className="blog-body">
                So post-diagnostic support only works if patients use it. These things help:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Daily and low effort.</strong> A two-minute check-in fits into a day. A weekly session needs planning, which is often the hard part with ADHD.</li>
                <li><strong>There when the patient needs it.</strong> Help is often needed in the evening and at weekends, when clinics are closed.</li>
                <li><strong>Practical and started on day one.</strong> Help with the task in front of them, like <Link href="/blog/why-adhd-task-breakdown-works" className="text-blue-600 hover:underline">breaking a task into steps</Link>, set up while the patient is still with you.</li>
                <li><strong>Part of their care.</strong> When it carries your clinic&apos;s name and links to your team, patients see it as part of their care.</li>
              </ul>
              <br />
              <h2 className="blog-subheader">What Combination of Post-Diagnostic Support Works Best?</h2>
              <p className="blog-body">
                For most ADHD clinics, the best combination is a clinician touchpoint where it is clinically needed, plus daily digital support for everything in between. Diagnosis has to be the start of continuing care, and this makes it practical for every patient.
              </p>
              <ol className="list-decimal ml-8 blog-body space-y-3">
                <li><strong>Explain the diagnosis well.</strong> Use the feedback appointment for the structured discussion NICE describes, and give a short written summary.</li>
                <li><strong>Keep clinician time for clinical work.</strong> Titration, side effects, risk and medication reviews. NICE says medication should be reviewed at least once a year. <Link href="/blog/adhd-and-medication" className="text-blue-600 hover:underline">Medication works better with support around it</Link>.</li>
                <li><strong>Give every patient daily digital support from day one.</strong> Linked to your clinic, for planning, <Link href="/blog/adhd-and-routines" className="text-blue-600 hover:underline">routines</Link>, <Link href="/blog/adhd-sleep-foundation" className="text-blue-600 hover:underline">sleep</Link> and overwhelm.</li>
                <li><strong>Signpost to charities and peer support.</strong> The Fonagy review lists peer support as part of the offer.</li>
                <li><strong>Offer groups or coaching to patients who want more,</strong> if your budget allows.</li>
                <li><strong>Use the outcome data at every review.</strong> Shared planning works better when it is based on how the patient has been doing between appointments.</li>
              </ol>
              <br />
              <p className="blog-body">
                This mix covers all four parts of the offer and reaches every patient. Tracking how patients are doing is also just good duty of care. And when clinics are compared on outcomes, referrals go to the clinic that does it better.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Where Does Romi Fit?</h2>
              <p className="blog-body">
                Romi is an example of clinic-linked digital support. At its core, Romi is an executive function assistant, built to help adults with ADHD function better and feel better, every day, from the moment they are diagnosed.
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Daily support between appointments.</strong> Practical help with planning the day, starting tasks, routines, sleep and overwhelm, at any hour. Your team does not have to run it.</li>
                <li><strong>Outcome data for your clinic.</strong> As patients use Romi, it collects ADHD symptom check-ins using ASRS questions, plus mood, sleep, focus, anxiety and whether medication was taken. Patients choose whether to share it with your clinic. Nothing is interpreted by AI: you see what patients entered.</li>
                <li><strong>Standards you can check.</strong> Romi is registered with the MHRA as a Class I medical device. It meets the NHS standards for clinical safety (DCB0129), digital health technology (DTAC) and data security (DSPT).</li>
                <li><strong>Alongside your care.</strong> Practical day-to-day support alongside the care you provide, for a fraction of the cost of coaching, and it can carry your clinic&apos;s brand. It does not replace medication reviews.</li>
              </ul>
              <br />
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 my-8 shadow-md">
                <p className="blog-body text-lg leading-relaxed">
                  <strong>Building your post-diagnostic offer before April 2027?</strong> See <Link href="/romiforclinics" className="text-blue-600 hover:underline font-semibold">how Romi works for ADHD clinics</Link> and book a 20-minute call. We will show you how clinics give every patient daily support after diagnosis, and the outcome data to prove it.
                </p>
              </div>
              <br />
              <p className="blog-body">
                For the patient&apos;s side of the same journey, see <Link href="/blog/post-diagnostic-support-for-adhd" className="text-blue-600 hover:underline">what post-diagnostic support for ADHD is</Link> and <Link href="/blog/adhd-diagnosis-not-symptom-reduction" className="text-blue-600 hover:underline">what actually helps after an ADHD diagnosis</Link>.
              </p>
              <br />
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

export default AdhdPostDiagnosticSupportOptionsForClinicsBlog;
