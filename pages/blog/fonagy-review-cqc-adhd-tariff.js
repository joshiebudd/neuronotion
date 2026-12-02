import React from 'react';
import Link from 'next/link';
import { BlogArticle } from '../../src/romi';

// Single source for the visible FAQ block and the FAQPage schema.
const FAQS = [
  {
    q: "What is the Fonagy review?",
    a: "The Fonagy review is the independent review into mental health conditions, ADHD and autism in England, chaired by Professor Peter Fonagy of UCL. It recommends a needs-led system, CQC regulation of all ADHD and autism assessments, outcome data as a condition of funding, and a guaranteed post-diagnostic offer.",
  },
  {
    q: "When was the Fonagy review published?",
    a: "The Fonagy review final report was published on 9 October 2026. The government’s response came out the same day.",
  },
  {
    q: "Is the Fonagy review law?",
    a: "No. The Fonagy review makes recommendations. Nothing changes legally until the government brings in new regulations, or NHS England publishes new prices. Treat it as the direction things are heading, not rules already in force.",
  },
  {
    q: "When will the CQC start regulating ADHD assessments?",
    a: "There is no date yet. The government says it is working towards making all ADHD and autism assessments a CQC-regulated activity, but it needs new regulations first. None had been published as of 2 December 2026.",
  },
  {
    q: "What is the ADHD tariff for 2027?",
    a: "The 2027 ADHD tariff is a planned national set of prices for NHS-funded ADHD and autism services. It will cover assessment, post-diagnostic support and follow-ups. NHS England has said it will consult on it, with new payments intended from April 2027. No prices are published yet.",
  },
  {
    q: "Will Right to Choose change because of the Fonagy review?",
    a: "Right to Choose stays, but the Fonagy review wants Right to Choose providers to submit outcomes data as a condition of funding. Right to Choose assessments are NHS-funded, so the national ADHD tariff would also set what they are paid.",
  },
  {
    q: "Does the Fonagy review say ADHD is overdiagnosed?",
    a: "No. The review says “we cannot conclude that overdiagnosis is occurring at scale” (page 15). It found the underlying rate of ADHD looks broadly stable, while diagnoses have risen much faster. It also warned that the risk of misdiagnosis is growing if trends continue, which is one reason it wants tighter standards for assessments.",
  },
  {
    q: "What counts as post-diagnostic support for ADHD?",
    a: "The Fonagy review describes four parts: explanation, psychoeducation, shared planning, and a clear onward offer of support, treatment and intervention if needed. The review also says “a diagnostic report and signposting alone do not constitute an adequate post-diagnostic offer”. In other words, help that carries on after the report and fits what the person actually needs.",
  },
];

const FonagyReviewCqcAdhdTariffBlog = () => {
  return (
    <BlogArticle
      title="Fonagy Review: CQC and the ADHD Tariff Explained | Romi"
      description="The Fonagy review in plain English for ADHD clinics: CQC regulation of assessments, the April 2027 ADHD tariff, outcome data, and what to do now."
      slug="fonagy-review-cqc-adhd-tariff"
      keywords="fonagy review adhd, fonagy review, fonagy review cqc, cqc adhd assessment, cqc registered adhd assessment, adhd clinic cqc, adhd national tariff, adhd tariff 2027, nhs payment scheme 2027/28 adhd, adhd nhs payment scheme, adhd guide price, adhd post diagnostic support, right to choose adhd changes, independent review into mental health adhd and autism, adhd outcome data"
      ogTitle="The Fonagy Review, CQC and the ADHD Tariff, in Plain English"
      ogDescription="What the Fonagy review means for ADHD clinics: CQC regulation, outcome data and the 2027 ADHD tariff. What is confirmed, what is not, and what to do now."
      heading="The Fonagy Review, CQC and the 2027 ADHD Tariff: What ADHD Clinics Need to Know"
      category="For ADHD Clinics"
      date="Dec. 2, 2026"
      datePublished="2026-12-02"
      readingTime="10 min read"
      heroImage="https://images.pexels.com/photos/6855079/pexels-photo-6855079.jpeg?auto=compress&cs=tinysrgb&w=1200"
      faqs={FAQS}
    >
      <div className="blog-content">
              {/* TL;DR Section */}
              <div className="bg-blue-100 border-l-4 border-blue-500 p-6 mb-8">
                <h2 className="text-xl font-bold mb-3 text-gray-900">Key Takeaways</h2>
                <ul className="list-disc ml-5 space-y-2 text-gray-800">
                  <li>The Fonagy review is the independent review into mental health, ADHD and autism, published on 9 October 2026. Its message for clinics: diagnosis has to be the start of continuing care</li>
                  <li>The Fonagy review calls for every ADHD and autism assessment to be regulated by the CQC. The government says it is working towards this, but there is no start date</li>
                  <li>NHS England has said it will consult on a national ADHD tariff covering assessment, post-diagnostic support and follow-ups. New payments are intended from April 2027. No prices are published yet</li>
                  <li>Outcome data is becoming what clinics get judged and paid on. The review found only around 10 of roughly 120 ADHD providers submitted data</li>
                  <li>Clinics that can show a real post-diagnostic offer, and the outcomes to prove it, will be ready whatever the final rules look like</li>
                </ul>
              </div>

              <p className="lead blog-body italic">
                The Fonagy review is the independent review into mental health conditions, ADHD and autism in England, published on 9 October 2026. For ADHD clinics it points three ways. Assessments are heading for CQC regulation. Outcome data is becoming a condition of funding. And post-diagnostic support is meant to be paid for through a national ADHD tariff from April 2027.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Put simply, the direction is that ADHD assessments will be inspected, funded and compared on what happens to patients after the report is written, rather than on how many assessments a clinic completes. Diagnosis has to be the start of continuing care. This guide explains the Fonagy review, CQC regulation and the ADHD tariff in plain English. It shows what is confirmed, what is not, and what to do now.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Why Should ADHD Clinics Care About the Fonagy Review?</h2>
              <p className="blog-body">
                Because the Fonagy review changes what a good ADHD clinic looks like. Until now, a good clinic assessed people quickly and wrote a solid report. The review says that is no longer enough on its own.
              </p>
              <br />
              <br />
              <p className="blog-body">
                I was diagnosed with ADHD at 10, and nobody around me understood what it meant, including me. Now I talk to ADHD clinics every week, and most of them want to do more for patients after diagnosis. The problem has been money: nobody has paid for anything after the report. Patients had a need that brought them to the clinic in the first place, and that need does not go away when they get a diagnosis.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The Fonagy review, CQC regulation and the ADHD tariff are three parts of one change. The review sets the direction. The CQC is how quality would be checked. The tariff is how the work would be paid for.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is Confirmed, and What Is Not Known Yet?</h2>
              <p className="blog-body">
                Here is where things stand. Last checked: 2 December 2026. We update this table when anything official changes.
              </p>
              <div className="relative overflow-x-auto my-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr>
                      <th scope="col" className="px-4 py-3">What</th>
                      <th scope="col" className="px-4 py-3">Where it stands</th>
                      <th scope="col" className="px-4 py-3">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3">Fonagy review final report</td>
                      <td className="px-4 py-3"><strong>Confirmed.</strong> Published 9 October 2026</td>
                      <td className="px-4 py-3">GOV.UK</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">CQC regulation of all ADHD and autism assessments</td>
                      <td className="px-4 py-3"><strong>Planned.</strong> The government is &quot;working towards&quot; it. No start date</td>
                      <td className="px-4 py-3">GOV.UK, 9 October 2026</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">National ADHD tariff for assessment, post-diagnostic support and follow-ups</td>
                      <td className="px-4 py-3"><strong>Planned.</strong> NHS England will consult. New payments intended from April 2027</td>
                      <td className="px-4 py-3">GOV.UK, 9 October 2026</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Tariff prices, including for post-diagnostic support</td>
                      <td className="px-4 py-3"><strong>Not known.</strong> Nothing published</td>
                      <td className="px-4 py-3">None yet</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Date of the tariff consultation</td>
                      <td className="px-4 py-3"><strong>Not known.</strong> Not announced</td>
                      <td className="px-4 py-3">None yet</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Outcome data as a condition of funding, including for Right to Choose</td>
                      <td className="px-4 py-3"><strong>Recommended</strong> by the Fonagy review</td>
                      <td className="px-4 py-3">Final report, Recommendation 5</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Ban on public adverts for NHS-funded ADHD assessments</td>
                      <td className="px-4 py-3"><strong>Recommended.</strong> The Health Secretary will write to the Advertising Standards Authority</td>
                      <td className="px-4 py-3">GOV.UK, 9 October 2026</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Guide prices for ADHD assessment, titration and annual review</td>
                      <td className="px-4 py-3"><strong>In force now,</strong> but not mandatory</td>
                      <td className="px-4 py-3">NHS England, March 2026</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Payment only when data standards are met</td>
                      <td className="px-4 py-3"><strong>In force now</strong></td>
                      <td className="px-4 py-3">NHS England, March 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <br />
              <h2 className="blog-subheader">What Is the Fonagy Review?</h2>
              <p className="blog-body">
                The Fonagy review is the independent review into mental health conditions, ADHD and autism, set up by the government. It was chaired by Professor Peter Fonagy of UCL, with Professor Sir Simon Wessely and Professor Gillian Baird as vice-chairs. The <a href="https://www.gov.uk/government/publications/independent-review-into-mental-health-conditions-adhd-and-autism-final-report" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">final report</a> came out on 9 October 2026, alongside the <a href="https://www.gov.uk/government/news/government-pledges-earlier-support-to-tackle-mental-health-crises" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">government&apos;s response</a>.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The review looked at why ADHD and autism diagnoses have risen so fast, and what to do about it. Its big idea is to move to what it calls &quot;a needs-led plus diagnosis system&quot;. In plain terms, support should follow need. Right now, support is gated behind a diagnosis. For the background, see <Link href="/blog/adhd-is-rising-why" className="text-blue-600 hover:underline">why ADHD diagnoses are rising</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Did the Fonagy Review Recommend for ADHD Clinics?</h2>
              <p className="blog-body">
                For ADHD clinics, the Fonagy review recommends four big things: a guaranteed post-diagnostic offer, CQC regulation of every assessment, outcome data as a condition of funding, and better tracking of how patients actually do.
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>A post-diagnostic offer for everyone (Recommendation 2).</strong> The review says: &quot;Guarantee a post-diagnostic offer tailored to the person&apos;s needs where diagnosis marks the beginning of continuing care&quot; (page 441). That offer has four parts: explanation, psychoeducation, shared planning, and a clear onward offer of support. The review is clear about the minimum: &quot;A diagnostic report and signposting alone do not constitute an adequate post-diagnostic offer&quot; (page 166).</li>
                <li><strong>CQC regulation of all assessments (Recommendation 5).</strong> Make ADHD and autism assessments &quot;CQC-regulated activity with consistent quality standards, data reporting and oversight&quot; (page 444). The same standards should apply to &quot;NHS, independent, voluntary and digital providers&quot;.</li>
                <li><strong>Outcome data as a condition of funding (Recommendation 5).</strong> All providers, &quot;including those operating under Right to Choose&quot;, should submit activity, quality and outcomes data &quot;as a condition of funding and accreditation&quot;. NHS-funded and private referrals should be reported separately (page 445).</li>
                <li><strong>Better outcome tracking (Recommendation 8).</strong> Collect better data on need, access, &quot;functioning, participation and outcomes&quot; (page 447).</li>
              </ul>
              <br />
              <p className="blog-body">
                The Fonagy review also changes what counts as success. It says success should not be measured &quot;by assessments, diagnoses or waiting lists alone&quot; (page 6). What matters is whether people can take part in work, education, relationships and family life. For a clinic, that is the big shift. How many assessments you did will matter less. How your patients are doing six months later will matter more. We cover this idea in <Link href="/blog/adhd-diagnosis-not-symptom-reduction" className="text-blue-600 hover:underline">why the goal is a better life, beyond fewer symptoms</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Will the CQC Regulate ADHD Assessments, and When?</h2>
              <p className="blog-body">
                Yes, CQC regulation of ADHD assessments is the plan, but there is no date. On 9 October 2026 the government said it is &quot;working towards making all diagnostic assessments a Care Quality Commission (CQC) regulated activity&quot;. That needs new regulations first, and none have been published.
              </p>
              <br />
              <br />
              <p className="blog-body">
                In simple terms, the ADHD assessment itself would need CQC registration, with set standards for quality, data and oversight. The Fonagy review also wants standards for assessing other conditions and day-to-day functioning, for when remote assessment is right, and for how assessors are trained (page 444). If anyone tells you CQC regulation of ADHD assessments starts on a set date, they are guessing.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Do ADHD Assessment Clinics Need to Be CQC Registered Now?</h2>
              <p className="blog-body">
                It depends on what your clinic does today. CQC registration is tied to specific &quot;regulated activities&quot;, so check the CQC&apos;s <a href="https://www.cqc.org.uk/guidance-regulation/registration/what-registration/who-needs-register-cqc" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">guidance on who needs to register</a> against what you actually do.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The Fonagy review found some providers delivering NHS-funded ADHD assessments while &quot;operating without Care Quality Commission registration&quot; (page 266). The CQC plan is meant to close that gap. If your clinic also prescribes and titrates medication, you are likely to be registered for that already. The change is about bringing the assessment itself, including assessment-only services, under the CQC. This is general information, not regulatory advice.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Does the Fonagy Review Apply to Private ADHD Clinics?</h2>
              <p className="blog-body">
                Partly, yes. The funding parts of the Fonagy review hit NHS-funded and Right to Choose work hardest. But CQC regulation would cover every ADHD assessment provider, private ones included. And the review wants private referrals reported separately, not left out.
              </p>
              <br />
              <br />
              <p className="blog-body">
                There is a second reason private clinics should care: shared care. Most private patients rely on their GP agreeing to take over prescribing. The review found that GP acceptance of shared care for independent providers has fallen to around 62% (page 329). It says GPs are worried about assessment quality and about &quot;the availability of ongoing specialist support&quot;. So support after diagnosis is not only good care. It also helps your patients keep getting their medication.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Is the ADHD National Tariff?</h2>
              <p className="blog-body">
                The ADHD national tariff is a planned national set of prices for NHS-funded ADHD and autism services. The government said NHS England will consult on these prices, and that they will cover &quot;assessment, post-diagnostic support and follow-ups&quot;. NHS England &quot;intends to introduce finalised new payment arrangements from April 2027&quot;. Right to Choose assessments are NHS-funded, so the new prices would apply to them too.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Today there is no ADHD tariff, only guide prices. These come from NHS England&apos;s <a href="https://www.england.nhs.uk/wp-content/uploads/2026/03/26-27NHSPS-SD-ADHD-and-Autism-Payment-Guidance.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2026/27 ADHD and autism payment guidance</a>, and they are not mandatory:
              </p>
              <div className="relative overflow-x-auto my-6">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr>
                      <th scope="col" className="px-4 py-3">Adult ADHD (2026/27)</th>
                      <th scope="col" className="px-4 py-3">Guide price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3">Assessment, face to face (includes psychoeducation and follow-up as required)</td>
                      <td className="px-4 py-3">£850</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Assessment, virtual</td>
                      <td className="px-4 py-3">£700</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Titration</td>
                      <td className="px-4 py-3">£400</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Annual review, with shared care</td>
                      <td className="px-4 py-3">£150</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Annual review, without shared care</td>
                      <td className="px-4 py-3">£265</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="blog-body">
                Why change it? The <a href="https://www.hfma.org.uk/articles/adhd-and-autism-tariffs-be-introduced-2027" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Healthcare Financial Management Association</a> reports that prices differ by around four times between areas, and do not reflect how complex a case is. The Fonagy review adds that NHS spending on independent ADHD providers has risen by around 252% in three years (page 18). A national tariff is meant to make the money fairer, and to pay for the parts of care that go unpaid today.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Will the NHS Pay for ADHD Post-Diagnostic Support From April 2027?</h2>
              <p className="blog-body">
                That is the plan, but nothing is priced yet. The government has said the ADHD tariff will cover post-diagnostic support. Until NHS England publishes its consultation, nobody knows how much it will pay, or what will count.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Here is the honest picture today. Clinics have been asked to provide support after diagnosis with no budget for it. There is no separate payment for post-diagnostic support in the 2026/27 guidance. From April 2027, that is meant to change. For the patient&apos;s side of the same gap, read <Link href="/blog/post-diagnostic-support-for-adhd" className="text-blue-600 hover:underline">what post-diagnostic support for ADHD is</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Outcome Data Will ADHD Providers Have to Report?</h2>
              <p className="blog-body">
                Nobody has published the exact list yet. But the direction is clear: activity, quality and outcomes, reported the same way by every provider, with NHS and private patients kept separate.
              </p>
              <br />
              <br />
              <p className="blog-body">
                This is where most clinics have the furthest to go. The Fonagy review found that &quot;among approximately 120 ADHD service providers, only around 10 submitted data&quot; (page 329). And some of this is already in force. NHS England&apos;s current guidance says commissioners &quot;should only approve payment when providers meet the required data and invoicing standards&quot;. Put simply, if you cannot show what happened to your patients, it will get harder to get paid. And tracking how patients are doing is just good duty of care.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The practical problem is timing. Most outcome measures get filled in at appointments, and appointments are weeks apart. So data collected only at appointments misses most of a patient&apos;s life. That gap is exactly what we built Romi to fill, and there is more on that below.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Can ADHD Clinics Still Advertise NHS-Funded Assessments?</h2>
              <p className="blog-body">
                For now, yes. But the Fonagy review recommends banning adverts for NHS-funded ADHD and autism assessments aimed directly at the public. The government said the Health Secretary will write to the Advertising Standards Authority. In <a href="https://www.gov.uk/government/speeches/minister-mcgovern-speech-on-mental-health-adhd-and-autism" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">a speech the same day</a>, the minister said the government will also work with the Authority &quot;to tackle misleading advertising related to autism and ADHD services&quot;.
              </p>
              <br />
              <br />
              <p className="blog-body">
                If the ban goes ahead, clinics will win NHS referrals on reputation and quality, not ad spend. Referrals go to the clinic that does it better, and good outcomes are the clearest way to prove it.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Should ADHD Clinics Do Before April 2027?</h2>
              <p className="blog-body">
                Get ready for the direction of the Fonagy review now, rather than waiting for the final CQC rules and tariff prices. None of these steps will be wasted, whatever the details turn out to be.
              </p>
              <ol className="list-decimal ml-8 blog-body space-y-3">
                <li><strong>Write down your post-diagnostic offer.</strong> One page, using the review&apos;s four parts: explanation, psychoeducation, shared planning and onward support. If you already offer support, this is how you prove it. Our <Link href="/blog/needs-led-adhd-support-after-diagnosis" className="text-blue-600 hover:underline">guide to needs-led support after diagnosis</Link> has a minimum-standard table you can use.</li>
                <li><strong>Make sure every patient gets it.</strong> The review asks for a guaranteed offer, and says a report and signposting alone is not adequate.</li>
                <li><strong>Start collecting outcome data now.</strong> Track day-to-day functioning as well as symptoms, and collect it between appointments too. You want months of data before April, not a plan to start in April. See <Link href="/blog/adhd-outcome-measures-adults" className="text-blue-600 hover:underline">which ADHD outcome measures clinics use</Link>.</li>
                <li><strong>Keep NHS and private patients separate in your data.</strong> The review asks for them to be reported separately.</li>
                <li><strong>Check your CQC registration against what you actually do.</strong> Assessment, prescribing, titration and remote work. Know what you are registered for, and what might need registering later.</li>
                <li><strong>Look at the gap between titration appointments.</strong> Side effects, questions and drop-off happen between appointments. <Link href="/blog/adhd-and-medication" className="text-blue-600 hover:underline">Medication works better with support around it</Link>, and it helps the shared-care conversation with GPs too.</li>
                <li><strong>Review your marketing.</strong> If you advertise NHS-funded assessments to the public, plan for a world where you cannot.</li>
                <li><strong>Know what support after diagnosis costs you per patient.</strong> When the tariff prices land, you will want to know straight away if the numbers work. Hiring more people to do this does not scale, so look at options that do not add clinician time. We compare <Link href="/blog/adhd-post-diagnostic-support-options-for-clinics" className="text-blue-600 hover:underline">the post-diagnostic support options clinics use</Link>, with rough costs.</li>
              </ol>
              <br />
              <h2 className="blog-subheader">Where Does Romi Fit?</h2>
              <p className="blog-body">
                Romi gives your ADHD patients daily support from the day they are diagnosed. It also gives your clinic the outcome data to show it, without adding a minute of clinician time.
              </p>
              <br />
              <br />
              <p className="blog-body">
                At its core, Romi is an executive function assistant, built to help adults with ADHD function better and feel better, every day. Here is how it lines up with what the Fonagy review asks for:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>A post-diagnostic offer for every patient.</strong> Practical help with the things ADHD makes hard, like planning the day, starting tasks, routines, sleep and overwhelm. It is there at any hour, including between appointments.</li>
                <li><strong>Outcome data between appointments.</strong> As patients use Romi, it quietly collects outcome data in the background: ADHD symptom check-ins using ASRS questions, plus mood, sleep, focus, anxiety and whether medication was taken. Patients choose whether to share it with your clinic. Nothing is interpreted by AI: you see what patients entered.</li>
                <li><strong>Standards you can check.</strong> Romi is registered with the MHRA as a Class I medical device. It meets the NHS standards for clinical safety (DCB0129), digital health technology (DTAC) and data security (DSPT). Use our <Link href="/blog/nhs-approved-adhd-app" className="text-blue-600 hover:underline">15-question checklist for ADHD apps</Link> on any supplier, including us.</li>
                <li><strong>No extra workload.</strong> Romi works alongside the care you already give, for a fraction of the cost of coaching. Your team does not have to run it, and it can carry your clinic&apos;s brand.</li>
              </ul>
              <br />
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 my-8 shadow-md">
                <p className="blog-body text-lg leading-relaxed">
                  <strong>Getting your clinic ready for April 2027?</strong> See <Link href="/romiforclinics" className="text-blue-600 hover:underline font-semibold">how Romi works for ADHD clinics</Link> and book a 20-minute call. We will show you how clinics give every patient daily support after diagnosis, and the outcome data to prove it.
                </p>
              </div>
              <br />
              <h2 className="blog-subheader">What Happens Next?</h2>
              <p className="blog-body">
                Three things are worth watching, and we will update this page as soon as any of them changes:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>The NHS England tariff consultation.</strong> This is the big one. It should show proposed prices for ADHD assessment, post-diagnostic support and follow-ups.</li>
                <li><strong>New CQC regulations.</strong> These are needed before the CQC can regulate ADHD and autism assessments on their own.</li>
                <li><strong>Advertising rules.</strong> Any change from the Advertising Standards Authority on NHS-funded assessments.</li>
              </ul>
              <br />
              <p className="blog-body">
                If you run an ADHD clinic, now is the time to move from &quot;we assess&quot; to &quot;we assess, support, and can prove it&quot;. For the patient&apos;s view of the same journey, see <Link href="/blog/while-waiting-for-adhd-assessment" className="text-blue-600 hover:underline">what to do while waiting for an ADHD assessment</Link> and <Link href="/blog/undiagnosed-adhd" className="text-blue-600 hover:underline">why support should not wait for a diagnosis</Link>.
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

export default FonagyReviewCqcAdhdTariffBlog;
