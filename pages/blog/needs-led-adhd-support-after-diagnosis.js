import React from 'react';
import Link from 'next/link';
import { BlogArticle } from '../../src/romi';

// Single source for the visible FAQ block and the FAQPage schema.
const FAQS = [
  {
    q: "What is needs-led ADHD support?",
    a: "Needs-led ADHD support is help matched to how ADHD affects a person’s daily life, such as planning, sleep, work or mood, rather than to the diagnosis alone. It starts when the need is clear and carries on after diagnosis, at whatever level the person needs. The Fonagy review calls for “a needs-led plus diagnosis system” in England.",
  },
  {
    q: "What should ADHD post-diagnostic support include?",
    a: "ADHD post-diagnostic support should include an explanation of the diagnosis, psychoeducation, shared planning, peer support and a clear onward offer of support. That list comes from the Fonagy review (pages 425 and 441). The review also says a report and signposting alone is not an adequate offer.",
  },
  {
    q: "What is an ADHD psychoeducation group?",
    a: "An ADHD psychoeducation group is a short course where adults with ADHD learn together about how ADHD works, treatment options and practical strategies. Most adult programmes studied so far use a group format. Groups let one clinician reach many patients at once.",
  },
  {
    q: "How long should ADHD support after diagnosis last?",
    a: "There is no set length. The Fonagy review describes diagnosis as “the beginning of continuing care”. A good plan has a clear first 90 days, then ongoing monitoring and review. NICE says ADHD medication should be reviewed at least once a year.",
  },
  {
    q: "Is ADHD post-diagnostic support a legal requirement?",
    a: "Not yet. The Fonagy review recommends a guaranteed offer, and NHS England has said it will consult on prices that cover post-diagnostic support, with new payments intended from April 2027. NICE guidance already expects a structured discussion and a shared treatment plan after diagnosis. Last checked 2 December 2026.",
  },
  {
    q: "How can a clinic measure if its post-diagnostic support is working?",
    a: "Track three things: whether each patient got each part of the offer, how their symptoms, functioning and wellbeing change from a baseline, and what patients say. Collect data between appointments as well as at them.",
  },
];

const NeedsLedAdhdSupportAfterDiagnosisBlog = () => {
  return (
    <BlogArticle
      title="Needs-Led Approach to ADHD After Diagnosis: Clinic Guide"
      description="A needs-led approach to ADHD matches support to what each person needs. What clinics should offer after diagnosis, and how to show it is working."
      slug="needs-led-adhd-support-after-diagnosis"
      keywords="needs led approach adhd, needs-led adhd support, needs-led plus diagnosis, adhd post diagnosis support, adhd support after diagnosis, adhd psychoeducation for adults, adhd psychoeducation group, what should post-diagnostic support include, post-diagnostic pathway adhd, adhd post-diagnostic offer, fonagy review post-diagnostic offer, adhd shared treatment plan, adhd clinic post-diagnostic standard, first 90 days after adhd diagnosis"
      ogTitle="What Good ADHD Support After Diagnosis Looks Like: A Clinic Guide"
      ogDescription="A minimum standard for ADHD support after diagnosis: what each part looks like, who can deliver it, and the evidence that shows it is happening."
      heading="The Needs-Led Approach to ADHD After Diagnosis: What Clinics Should Offer"
      category="For ADHD Clinics"
      date="Dec. 2, 2026"
      datePublished="2026-12-02"
      readingTime="11 min read"
      heroImage="https://images.pexels.com/photos/39045225/pexels-photo-39045225.jpeg?auto=compress&cs=tinysrgb&w=1200"
      faqs={FAQS}
    >
      <div className="blog-content">
              {/* TL;DR Section */}
              <div className="bg-blue-100 border-l-4 border-blue-500 p-6 mb-8">
                <h2 className="text-xl font-bold mb-3 text-gray-900">Key Takeaways</h2>
                <ul className="list-disc ml-5 space-y-2 text-gray-800">
                  <li>A needs-led approach to ADHD matches support to what each person needs in daily life, rather than to the diagnosis alone</li>
                  <li>The Fonagy review calls for a guaranteed offer after diagnosis: explanation, psychoeducation, shared planning, peer support and a clear onward offer of support</li>
                  <li>The review also says a diagnostic report and signposting alone is not an adequate post-diagnostic offer</li>
                  <li>Most clinics already do parts of this. The job now is to write the offer down, fill any gaps, and show that every patient gets it</li>
                  <li>The table below shows what good looks like for each part, who can deliver it, and how to show it is happening</li>
                </ul>
              </div>

              <p className="lead blog-body italic">
                A needs-led approach to ADHD is one where support is matched to what each person needs in daily life, rather than to the diagnosis alone. After diagnosis, that means a planned offer: an explanation of the diagnosis, psychoeducation, a shared plan, peer support and a clear onward offer of support. The Fonagy review calls for every person diagnosed to get this offer.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Diagnosis has to be the start of continuing care. Patients had a need that brought them to your clinic in the first place, and that need does not go away with a diagnosis.
              </p>
              <br />
              <br />
              <p className="blog-body">
                I talk to ADHD clinics every week. Most already do some of this. The harder part is showing it in a way a commissioner or inspector can check. This guide shows how to evidence what you already offer, fill any gaps, and plan the first 90 days.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is a Needs-Led Approach to ADHD?</h2>
              <p className="blog-body">
                A needs-led approach to ADHD means support is based on how ADHD affects a person&apos;s daily life, and starts as soon as that need is clear. It does not wait for a diagnosis, and it carries on after one. The level of support goes up or down as the person&apos;s needs change.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The Fonagy review calls this &quot;a needs-led plus diagnosis system&quot; (page 6). It says support &quot;should be available according to a person&apos;s needs before, during and after assessment&quot;. Today, support is often gated behind a diagnosis. We explain why that needs to change in <Link href="/blog/undiagnosed-adhd" className="text-blue-600 hover:underline">why ADHD support should not wait for a diagnosis</Link>. Here is the difference in practice:
              </p>
              <div className="relative overflow-x-auto my-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr>
                      <th scope="col" className="px-4 py-3">Question</th>
                      <th scope="col" className="px-4 py-3">Diagnosis-led</th>
                      <th scope="col" className="px-4 py-3">Needs-led</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3">When does support start?</td>
                      <td className="px-4 py-3">After a diagnosis</td>
                      <td className="px-4 py-3">When the need is clear, and it carries on after diagnosis</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">What decides the support?</td>
                      <td className="px-4 py-3">The diagnosis</td>
                      <td className="px-4 py-3">How ADHD affects the person&apos;s daily life, health and circumstances</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">What does the plan look like?</td>
                      <td className="px-4 py-3">The same pathway for everyone with the diagnosis</td>
                      <td className="px-4 py-3">Layered and personal, reviewed as needs change</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">How is success judged?</td>
                      <td className="px-4 py-3">Assessments completed and waiting times</td>
                      <td className="px-4 py-3">How the person functions and takes part in work, study and family life</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="blog-body">
                The review says support should be matched to need &quot;rather than assuming that everyone with the same diagnosis requires the same pathway&quot; (page 401).
              </p>
              <br />
              <br />
              <p className="blog-body">
                So what counts as &quot;need&quot;? The Fonagy review names six dimensions of need (page 415). In plain terms, they are six questions. How is the person coping day to day? How likely are things to get worse? What else is going on, such as anxiety or another condition? What is their home, work or study life like? What would actually help? And how much can they take on right now?
              </p>
              <br />
              <br />
              <p className="blog-body">
                For assessment clinics, one line matters most. The review says &quot;needs-led support is additive&quot;, and that diagnosis &quot;remains essential for treatment, specialist intervention, and the legal rights and protections that depend upon it&quot; (page 415). So assessment stays at the centre. A needs-led approach adds support around it. For regulation and funding, see our guide to <Link href="/blog/fonagy-review-cqc-adhd-tariff" className="text-blue-600 hover:underline">the Fonagy review, CQC and the ADHD tariff</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Should ADHD Post-Diagnostic Support Include?</h2>
              <p className="blog-body">
                ADHD post-diagnostic support should include five parts: an explanation of the diagnosis, psychoeducation, shared planning, peer support and a clear onward offer of support. Last checked: 2 December 2026.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The four core parts come from Recommendation 2 of the <a href="https://www.gov.uk/government/publications/independent-review-into-mental-health-conditions-adhd-and-autism-final-report" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Fonagy review</a>: &quot;Guarantee a post-diagnostic offer tailored to the person&apos;s needs where diagnosis marks the beginning of continuing care: explanation, psychoeducation, shared planning and a clear onward offer of support, treatment and intervention if needed&quot; (page 441). In its summary of actions, the review adds peer support to that list (page 425). It also sets a floor: &quot;A diagnostic report and signposting alone do not constitute an adequate post-diagnostic offer&quot; (page 166).
              </p>
              <br />
              <br />
              <p className="blog-body">
                These are recommendations, and none is in force yet. But they match NICE guideline <a href="https://www.nice.org.uk/guidance/ng87/chapter/Recommendations" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">NG87</a>, which already applies. NICE says clinicians should &quot;have a structured discussion&quot; after diagnosis about how ADHD could affect the person&apos;s life (1.4.3). It also asks for &quot;a comprehensive, holistic shared treatment plan&quot; (1.5.2).
              </p>
              <br />
              <br />
              <p className="blog-body">
                For NHS work, part of this is already paid for. NHS England&apos;s <a href="https://www.england.nhs.uk/wp-content/uploads/2026/03/26-27NHSPS-SD-ADHD-and-Autism-Payment-Guidance.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2026/27 ADHD payment guidance</a> includes &quot;psychoeducation&quot; in the adult assessment guide price (page 14). For the patient&apos;s side of the same journey, read <Link href="/blog/post-diagnostic-support-for-adhd" className="text-blue-600 hover:underline">what post-diagnostic support for ADHD means for patients</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is a Good Minimum Standard for ADHD Support After Diagnosis?</h2>
              <p className="blog-body">
                A good minimum standard means every patient gets each part of the offer, in a way that suits them, with a record that shows it happened. This table shows each part, who can deliver it, and the evidence a commissioner or the CQC could ask for.
              </p>
              <div className="relative overflow-x-auto my-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr>
                      <th scope="col" className="px-4 py-3">Part of the offer</th>
                      <th scope="col" className="px-4 py-3">What good looks like</th>
                      <th scope="col" className="px-4 py-3">Who can deliver it</th>
                      <th scope="col" className="px-4 py-3">How you can show it is happening</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3"><strong>Explanation</strong></td>
                      <td className="px-4 py-3">A structured conversation soon after diagnosis about what ADHD means for this person, including their strengths. A plain-English summary they can keep and share.</td>
                      <td className="px-4 py-3">Clinician</td>
                      <td className="px-4 py-3">A note of the conversation in every record. A copy of the summary on file.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Psychoeducation</strong></td>
                      <td className="px-4 py-3">ADHD-focused information on how ADHD works, treatment options and practical strategies for home, work and relationships. Offered in more than one format.</td>
                      <td className="px-4 py-3">Clinician, group, digital, peer</td>
                      <td className="px-4 py-3">Who was offered it and who took it up. A course outline. Patient feedback.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Shared planning</strong></td>
                      <td className="px-4 py-3">A written plan agreed with the patient. It covers their goals, treatment choices, practical changes and who to contact. It is reviewed over time.</td>
                      <td className="px-4 py-3">Clinician with the patient. Digital tools can help patients follow the plan day to day</td>
                      <td className="px-4 py-3">A plan on file that includes the patient&apos;s own goals. The dates it was reviewed.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Peer support</strong></td>
                      <td className="px-4 py-3">An introduction to at least one peer group, local or online. Support for family members where the patient wants it.</td>
                      <td className="px-4 py-3">Peer groups, charities, clinic-run groups</td>
                      <td className="px-4 py-3">A record that peer support was offered, and where the patient was referred.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Clear onward offer</strong></td>
                      <td className="px-4 py-3">The patient knows what happens next and how to get back in touch if things change. This covers medication, therapy, work or study adjustments, and GP shared care.</td>
                      <td className="px-4 py-3">Clinician and admin team, with the GP</td>
                      <td className="px-4 py-3">A written onward plan. Referral and shared-care letters. How quickly patient questions get answered.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Monitoring and review</strong> (ties the parts together)</td>
                      <td className="px-4 py-3">Regular checks on symptoms, daily functioning and wellbeing, between appointments as well as at them.</td>
                      <td className="px-4 py-3">Clinician at reviews, digital check-ins between appointments</td>
                      <td className="px-4 py-3">Outcome measures at a baseline and over time, with NHS and private patients reported separately.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="blog-body">
                How to use it: for each row, give your clinic one of three answers. We do this and can show it. We do this but cannot show it yet. We do not do this yet. The second answer is the most common, and it is the quickest to fix.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is ADHD Psychoeducation for Adults, and How Can Clinics Deliver It?</h2>
              <p className="blog-body">
                ADHD psychoeducation for adults is structured information and support that helps a person understand their ADHD and manage it day to day. The Fonagy review defines psychoeducation as &quot;a therapeutic intervention for patients, families and supporters that provides information and support to better understand and cope with illness&quot; (page 460).
              </p>
              <br />
              <br />
              <p className="blog-body">
                What goes into it? A <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10811906/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2024 scoping review in BMC Psychiatry</a> found seven common themes in adult ADHD psychoeducation. They were the diagnosis, treatment options, physical health, what living with ADHD is like, social life, coping skills, and work. Most programmes &quot;followed a group format&quot;. The review also says the research is not yet ready to measure how well psychoeducation works across studies. That is one more reason to track how your own patients do.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Clinics usually deliver ADHD psychoeducation in four ways, and most use more than one:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>One-to-one at the feedback appointment.</strong> Good for first questions, but hard to fit a full course in.</li>
                <li><strong>An ADHD psychoeducation group.</strong> One clinician reaches many patients at once. Partners and family can often join too.</li>
                <li><strong>Digital.</strong> Available at any hour, at the patient&apos;s own pace.</li>
                <li><strong>Peer-led.</strong> Hearing from someone with ADHD helps the information land, and it builds peer support too.</li>
              </ul>
              <br />
              <p className="blog-body">
                The practical challenge is attendance. ADHD makes it hard to remember a fixed session. So keep sessions short, send reminders, and put the key points somewhere patients can come back to. Hiring more staff to run more sessions is not going to scale.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Does Good Post-Diagnostic Support Look Like in the First 90 Days?</h2>
              <p className="blog-body">
                In the first 90 days after an ADHD diagnosis, good support moves from understanding, to a shared plan, to a first review of daily life. Here is a simple plan you can adapt:
              </p>
              <div className="relative overflow-x-auto my-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr>
                      <th scope="col" className="px-4 py-3">When</th>
                      <th scope="col" className="px-4 py-3">What happens</th>
                      <th scope="col" className="px-4 py-3">Why it matters</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3"><strong>Week 1</strong></td>
                      <td className="px-4 py-3">The explanation conversation and a written summary. Baseline measures of symptoms, functioning and wellbeing. A named contact at the clinic. An introduction to peer support. Practical daily support switched on.</td>
                      <td className="px-4 py-3">Questions come up in the first few days. A baseline makes later progress visible.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Month 1</strong></td>
                      <td className="px-4 py-3">Psychoeducation offered as a group, digitally or one to one. A shared plan agreed in writing. Work or study adjustments discussed. If medication starts, symptoms and side effects recorded at each dose change.</td>
                      <td className="px-4 py-3">The plan turns information into action. Questions and side effects can come up between titration appointments.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>Month 3</strong></td>
                      <td className="px-4 py-3">A first review against the baseline: what has changed at home, at work and in relationships? The plan is updated, and the onward route confirmed, such as GP shared care, therapy or coaching.</td>
                      <td className="px-4 py-3">This is the first real evidence that the offer is working for this patient.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>After month 3</strong></td>
                      <td className="px-4 py-3">Support carries on. Monitoring continues between reviews. Medication is reviewed at least once a year. There is a clear route back in if things change.</td>
                      <td className="px-4 py-3">ADHD is long term. Needs change with new jobs, relationships and life events.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="blog-body">
                The medication steps follow NICE NG87: record symptoms and side effects &quot;at baseline and at each dose change&quot; (1.7.26), and review medication &quot;at least once a year&quot; (1.10.1). Medication works better with support around it. The Fonagy review says medication should be &quot;one component of a broader package of care, including monitoring, psychoeducation, psychosocial support and attention to co-occurring conditions&quot; (pages 149 to 150). We cover this for patients in <Link href="/blog/adhd-and-medication" className="text-blue-600 hover:underline">where ADHD medication fits</Link>. For the month 1 talk about work, our guide to <Link href="/blog/reasonable-adjustments-for-adhd" className="text-blue-600 hover:underline">reasonable adjustments for ADHD</Link> makes a useful handout.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">How Can a Clinic Show Its Post-Diagnostic Offer Is Working?</h2>
              <p className="blog-body">
                A clinic can show its post-diagnostic offer is working by tracking three things. Did each patient get each part? How do their symptoms and daily life change over time? And what do patients say about it?
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Delivery.</strong> Use the minimum-standard table above as your checklist for every patient.</li>
                <li><strong>Outcomes.</strong> Measure symptoms, daily functioning and wellbeing at a baseline, then over time. Functioning matters as much as symptoms, as we explain in <Link href="/blog/adhd-diagnosis-not-symptom-reduction" className="text-blue-600 hover:underline">why the goal of ADHD care is a better life</Link>.</li>
                <li><strong>Experience.</strong> Ask patients a few short questions at month 1 and month 3.</li>
              </ul>
              <br />
              <p className="blog-body">
                The Fonagy review says success should not be measured &quot;by assessments, diagnoses or waiting lists alone&quot; (page 6). It recommends that all providers, including Right to Choose providers, submit outcomes data &quot;as a condition of funding and accreditation&quot; (page 445). The review found only around 10 of roughly 120 ADHD providers submitted data (page 329).
              </p>
              <br />
              <br />
              <p className="blog-body">
                Some of this is already in force. NHS England&apos;s guidance says commissioners &quot;should only approve payment when providers meet the required data and invoicing standards&quot;. The government has also said NHS England will consult on prices covering <a href="https://www.gov.uk/government/news/government-pledges-earlier-support-to-tackle-mental-health-crises" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">&quot;assessment, post-diagnostic support and follow-ups&quot;</a>, intended from April 2027. No prices are published yet. Last checked: 2 December 2026. Our <Link href="/blog/fonagy-review-cqc-adhd-tariff" className="text-blue-600 hover:underline">guide to the 2027 ADHD tariff</Link> tracks what is confirmed.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The practical problem is timing. If you only measure at appointments, you miss most of a patient&apos;s life. That gap is what we built Romi to fill. The Fonagy review stresses &quot;ongoing outcome monitoring and regular review in routine practice&quot; (page 150). Tracking how patients are doing is just good duty of care. And over time, referrals go to the clinic that does it better.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Where Does Romi Fit?</h2>
              <p className="blog-body">
                Romi gives every patient practical day-to-day support after diagnosis, and gives your clinic the outcome data to show it, without adding a minute of clinician time.
              </p>
              <br />
              <br />
              <p className="blog-body">
                At its core, Romi is an executive function assistant, built to help adults with ADHD function better and feel better, every day, from the moment they&apos;re diagnosed. Here is how it maps to the minimum standard above:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Onward support every patient can use.</strong> Practical help with planning the day, starting tasks, routines, sleep and overwhelm. It is there at any hour, including between appointments.</li>
                <li><strong>Monitoring and review.</strong> As patients use Romi, it collects outcome data: ADHD symptom check-ins using ASRS questions, plus mood, sleep, focus, anxiety and whether medication was taken. Patients choose whether to share it with your clinic. Nothing is interpreted by AI: you see what patients entered.</li>
                <li><strong>Standards you can check.</strong> Romi is registered with the MHRA as a Class I medical device. It meets the NHS standards for clinical safety (DCB0129), digital health technology (DTAC) and data security (DSPT).</li>
                <li><strong>Fits the care you already give.</strong> Practical day-to-day support alongside the care you provide, for a fraction of the cost of coaching. It can carry your clinic&apos;s brand.</li>
              </ul>
              <br />
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 my-8 shadow-md">
                <p className="blog-body text-lg leading-relaxed">
                  <strong>Want to show your post-diagnostic offer is working?</strong> See <Link href="/romiforclinics" className="text-blue-600 hover:underline font-semibold">how Romi works for ADHD clinics</Link> and book a 20-minute call. We will show you how clinics give every patient daily support after diagnosis, and the outcome data to prove it.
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

export default NeedsLedAdhdSupportAfterDiagnosisBlog;
