import React from 'react';
import Link from 'next/link';
import { BlogArticle } from '../../src/romi';

// Single source for the visible FAQ block and the FAQPage schema.
const FAQS = [
  {
    q: "What are ADHD outcome measures?",
    a: "ADHD outcome measures are standard questionnaires and rating scales that a clinic repeats over time to track how a patient is doing. They cover symptoms, day-to-day functioning, quality of life and overall change. Common examples for adults are the ASRS, the WFIRS-S, the AAQoL, the ACOS and the CGI.",
  },
  {
    q: "What is the best outcome measure for adult ADHD?",
    a: "There is no single best measure. Many adult clinics pair a symptom scale such as the ASRS with a functioning scale such as the WFIRS-S. Many add the PHQ-9 and GAD-7 for low mood and anxiety. A clinician rating such as the CGI or the ACOS adds the clinician’s view.",
  },
  {
    q: "What is the Adult ADHD Clinical Outcome Scale (ACOS)?",
    a: "The ACOS is a 15-item clinician-rated scale for routine outcome monitoring in adult ADHD clinics, published in BJPsych Open in 2024. It covers symptoms, day-to-day functioning and common problems such as anxiety, low mood and sleep. It takes a clinician about 3 minutes, and so far it has been tested in one clinic.",
  },
  {
    q: "How often should ADHD symptoms be monitored?",
    a: "NICE guideline NG87 says to record ADHD symptoms, impairment and side effects at baseline and at each dose change during titration. It also says to review medication at least once a year. Short check-ins between those points help clinics spot problems early.",
  },
  {
    q: "What is the difference between the ASRS and the WFIRS?",
    a: "The ASRS measures ADHD symptoms. The WFIRS measures how much difficulties affect daily life, such as family, work, social life and life skills. The ASRS has 18 questions and the self-report WFIRS-S has 69.",
  },
  {
    q: "Do ADHD clinics have to report outcome data?",
    a: "For NHS-funded work, data already affects payment. NHS England says commissioners should only approve payment when providers meet the required data and invoicing standards. The Fonagy review recommends outcomes data as a condition of funding for all providers. As of 2 December 2026 that is a recommendation, not a rule in force.",
  },
  {
    q: "Can outcome data be collected between appointments?",
    a: "Yes. Clinics can use short check-ins by phone, online form or app. Label this data as self-reported, get the patient’s consent to share it, and keep it separate from clinician ratings.",
  },
];

const AdhdOutcomeMeasuresAdultsBlog = () => {
  return (
    <BlogArticle
      title="ADHD Outcome Measures for Adults: A Guide for Clinics | Romi"
      description="ADHD outcome measures for adults compared: ASRS, ACOS, WFIRS-S, AAQoL, CGI, PHQ-9, GAD-7, WEMWBS. Items, time, licence and how often to measure."
      slug="adhd-outcome-measures-adults"
      keywords="adhd outcome measures, adult adhd outcome measures, adhd clinical outcome scale, acos adhd, adult adhd clinical outcome scale, weiss functional impairment rating scale, wfirs-s, adult adhd quality of life measure, aaqol, asrs v1.1, adult adhd self-report scale, clinical global impression adhd, cgi-s cgi-i, adhd monitoring guidelines, nice ng87 monitoring, routine outcome monitoring adhd, adhd proms, phq-9 gad-7 adhd, adhd titration monitoring, adhd annual review"
      ogTitle="ADHD Outcome Measures for Adults: 8 Scales Compared for Clinics"
      ogDescription="Which outcome measures adult ADHD clinics use, how long each takes, what the licence is, and how often to measure, with NICE and Fonagy review context."
      heading="ADHD Outcome Measures for Adults: Which Scales Clinics Use, and How to Track Them Between Appointments"
      category="For ADHD Clinics"
      date="Dec. 2, 2026"
      datePublished="2026-12-02"
      readingTime="10 min read"
      heroImage="https://images.pexels.com/photos/10895042/pexels-photo-10895042.jpeg?auto=compress&cs=tinysrgb&w=1200"
      faqs={FAQS}
    >
      <div className="blog-content">
              {/* TL;DR Section */}
              <div className="bg-blue-100 border-l-4 border-blue-500 p-6 mb-8">
                <h2 className="text-xl font-bold mb-3 text-gray-900">Key Takeaways</h2>
                <ul className="list-disc ml-5 space-y-2 text-gray-800">
                  <li>ADHD outcome measures are scales a clinic repeats over time to track symptoms, day-to-day functioning, quality of life and overall change.</li>
                  <li>Many adult clinics pair a symptom scale (ASRS) with a functioning scale (WFIRS-S), then add checks for anxiety and low mood. Our table compares eight measures.</li>
                  <li>NICE says to record symptoms, impairment and side effects at baseline and at each dose change, and to review at least once a year.</li>
                  <li>Outcome data is becoming what ADHD providers are paid on. The Fonagy review found only around 10 of roughly 120 ADHD providers submitted data.</li>
                  <li>Appointments are weeks apart. Short check-ins between them, labelled and shared with consent, fill the gap.</li>
                </ul>
              </div>

              <p className="lead blog-body italic">
                ADHD outcome measures are the questionnaires and rating scales a clinic uses to track how an adult with ADHD is doing over time. Many adult clinics pair a symptom scale, such as the ASRS, with a functioning scale, such as the WFIRS-S. Short checks for anxiety and low mood are common additions. NICE asks clinics to record symptoms, impairment and side effects at baseline and at each dose change, then review at least once a year.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Diagnosis has to be the start of continuing care, and outcome measures show whether that care is working. This guide is written for clinics. The scales are tools to track progress after diagnosis, not tests to take on your own.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Are ADHD Outcome Measures?</h2>
              <p className="blog-body">
                ADHD outcome measures are standard scales, repeated over time, that show whether a patient&apos;s symptoms and daily life are getting better. One score tells you little. The value comes from comparing scores at baseline, during treatment and at review.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Patient-reported outcome measures (PROMs) are filled in by the patient. Clinician-rated measures are scored by the clinician. Routine outcome monitoring means using a small set of both at set points for every patient. Good sets cover symptoms, <Link href="/blog/how-adhd-affects-every-part-of-your-life" className="text-blue-600 hover:underline">how ADHD affects every part of life</Link>, and common problems like anxiety, low mood and poor sleep.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Which Outcome Measures Do Adult ADHD Clinics Use?</h2>
              <p className="blog-body">
                Most adult ADHD clinics use one or more of four types: a symptom scale, a functioning scale, a quality of life measure and a clinician&apos;s overall rating. A <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11698188/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2024 paper on adult ADHD clinics</a> names the ASRS, the WFIRS, the AAQoL and clinical global impression scales as the usual choices.
              </p>
              <br />
              <br />
              <p className="blog-body">
                Last checked: 2 December 2026. Licences change, so confirm the terms with each owner before you build a scale into your forms or software.
              </p>
              <div className="relative overflow-x-auto my-6">
                <table className="w-full text-sm text-left romi-table-compact">
                  <thead>
                    <tr>
                      <th scope="col" className="px-4 py-3">Measure</th>
                      <th scope="col" className="px-4 py-3">What it measures</th>
                      <th scope="col" className="px-4 py-3">Items</th>
                      <th scope="col" className="px-4 py-3">Who completes it</th>
                      <th scope="col" className="px-4 py-3">Roughly how long</th>
                      <th scope="col" className="px-4 py-3">Licence</th>
                      <th scope="col" className="px-4 py-3">Best use in a clinic</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3"><strong>ASRS v1.1</strong> (Adult ADHD Self-Report Scale)</td>
                      <td className="px-4 py-3">Symptoms</td>
                      <td className="px-4 py-3">18 (Part A is the 6-question screener)</td>
                      <td className="px-4 py-3">Patient</td>
                      <td className="px-4 py-3">No official time</td>
                      <td className="px-4 py-3">Check with the owner. Copyright World Health Organization; requests to reproduce go to Harvard Medical School</td>
                      <td className="px-4 py-3">Symptom change at baseline, titration and review</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>ACOS</strong> (Adult ADHD Clinical Outcome Scale)</td>
                      <td className="px-4 py-3">Symptoms, day-to-day functioning and common co-occurring problems</td>
                      <td className="px-4 py-3">15</td>
                      <td className="px-4 py-3">Clinician (a patient version exists)</td>
                      <td className="px-4 py-3">About 3 minutes after the clinical interview</td>
                      <td className="px-4 py-3">Published with the open-access paper. Check with the authors</td>
                      <td className="px-4 py-3">A quick clinician rating at every contact</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>WFIRS-S</strong> (Weiss Functional Impairment Rating Scale, self-report)</td>
                      <td className="px-4 py-3">Day-to-day functioning across seven areas of life</td>
                      <td className="px-4 py-3">69</td>
                      <td className="px-4 py-3">Patient</td>
                      <td className="px-4 py-3">About 5 minutes</td>
                      <td className="px-4 py-3">Free for clinicians. Contact the author to post it online, use it in research or translate it</td>
                      <td className="px-4 py-3">Functioning at baseline and review</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>AAQoL</strong> (Adult ADHD Quality of Life Scale)</td>
                      <td className="px-4 py-3">Quality of life: life productivity, psychological health, life outlook, relationships</td>
                      <td className="px-4 py-3">29</td>
                      <td className="px-4 py-3">Patient</td>
                      <td className="px-4 py-3">No official time</td>
                      <td className="px-4 py-3">Check with the owner (the developer, the Brod Group)</td>
                      <td className="px-4 py-3">Quality of life at baseline and annual review</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>CGI-S and CGI-I</strong> (Clinical Global Impression)</td>
                      <td className="px-4 py-3">Overall severity (CGI-S) and overall change since treatment started (CGI-I)</td>
                      <td className="px-4 py-3">1 each, on a 7-point scale</td>
                      <td className="px-4 py-3">Clinician</td>
                      <td className="px-4 py-3">Under a minute for an experienced rater, after the review</td>
                      <td className="px-4 py-3">Free to use (a US government publication from 1976)</td>
                      <td className="px-4 py-3">Overall change at every review</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>PHQ-9</strong> (Patient Health Questionnaire)</td>
                      <td className="px-4 py-3">Depression symptoms</td>
                      <td className="px-4 py-3">9</td>
                      <td className="px-4 py-3">Patient</td>
                      <td className="px-4 py-3">No official time</td>
                      <td className="px-4 py-3">Free. Public domain, no permission needed</td>
                      <td className="px-4 py-3">Tracking low mood alongside ADHD</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>GAD-7</strong> (Generalised Anxiety Disorder scale)</td>
                      <td className="px-4 py-3">Anxiety symptoms</td>
                      <td className="px-4 py-3">7</td>
                      <td className="px-4 py-3">Patient</td>
                      <td className="px-4 py-3">No official time</td>
                      <td className="px-4 py-3">Free. Public domain, no permission needed</td>
                      <td className="px-4 py-3">Tracking anxiety alongside ADHD</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><strong>WEMWBS</strong> (Warwick-Edinburgh Mental Wellbeing Scale)</td>
                      <td className="px-4 py-3">Mental wellbeing</td>
                      <td className="px-4 py-3">14 (the short SWEMWBS has 7)</td>
                      <td className="px-4 py-3">Patient</td>
                      <td className="px-4 py-3">No official time</td>
                      <td className="px-4 py-3">Licence needed. NHS organisations and private companies pay a fee</td>
                      <td className="px-4 py-3">Wellbeing at baseline and annual review</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="blog-body">
                &quot;No official time&quot; means we found no completion time from the scale&apos;s owner. Sources: the <a href="https://adhdlearn.caddra.ca/wp-content/uploads/2022/08/CADDRA-Toolkit-Print-Version-June-2018.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">CADDRA toolkit</a> (ASRS, WFIRS-S), the 2024 ACOS paper (ACOS, plus WFIRS-S and AAQoL items) and <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2880930/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Busner and Targum, 2007</a> (CGI). Also the <a href="https://www.phqscreeners.com/select-screener" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">PHQ screeners site</a> (PHQ-9, GAD-7) and the <a href="https://warwick.ac.uk/services/innovations/wemwbs/licenses/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">University of Warwick</a> (WEMWBS).
              </p>
              <br />
              <br />
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>The ASRS has two parts.</strong> The six Part A questions form the screener, and Part B holds the other 12. For tracking change, all 18 give a fuller picture.</li>
                <li><strong>The ACOS is new.</strong> It was built at an adult ADHD clinic in Sligo, Ireland. Its authors say it has only been tested in one clinic.</li>
                <li><strong>The WEMWBS was not built for clinics.</strong> Warwick says neither version was developed for monitoring change in individuals or in clinical settings. Both have been shown to pick up change in individuals.</li>
              </ul>
              <br />
              <h2 className="blog-subheader">Why Is Outcome Data Becoming a Condition of Funding?</h2>
              <p className="blog-body">
                Outcome data is becoming what ADHD providers are paid and compared on. Some of this is already in force for NHS-funded work, and more is recommended. Last checked: 2 December 2026.
              </p>
              <br />
              <br />
              <p className="blog-body">
                NHS England&apos;s <a href="https://www.england.nhs.uk/wp-content/uploads/2026/03/26-27NHSPS-SD-ADHD-and-Autism-Payment-Guidance.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2026/27 ADHD and autism payment guidance</a> says &quot;commissioners should only approve payment when providers meet the required data and invoicing standards&quot;. The <a href="https://www.gov.uk/government/publications/independent-review-into-mental-health-conditions-adhd-and-autism-final-report" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Fonagy review</a> found that &quot;among approximately 120 ADHD service providers, only around 10 submitted data&quot; (page 329). It recommends:
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Outcomes data as a condition of funding (Recommendation 5).</strong> All providers, &quot;including those operating under Right to Choose&quot;, should submit &quot;consistent activity, quality and outcomes data as a condition of funding and accreditation&quot; (page 445).</li>
                <li><strong>Digital tools that collect consistent data (Recommendation 7).</strong> Pathway tools should &quot;collect consistent data and outcomes&quot; to support &quot;outcomes-based commissioning&quot; (page 446).</li>
                <li><strong>Better data on how people are doing (Recommendation 8).</strong> Improve data on &quot;need, access, functioning, participation and outcomes&quot; (page 447).</li>
              </ul>
              <br />
              <p className="blog-body">
                These are recommendations, not rules in force. But ADHD services are heading towards being inspected, funded and compared on what happens to patients after the report is written. Months of data before April 2027 will be worth more than a plan to start in April. For the policy background, read our guide to <Link href="/blog/fonagy-review-cqc-adhd-tariff" className="text-blue-600 hover:underline">the Fonagy review, CQC regulation and the 2027 ADHD tariff</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">What Does NICE Say About Monitoring Adults With ADHD?</h2>
              <p className="blog-body">
                NICE guideline NG87 asks clinics to measure at baseline, at every dose change, throughout treatment and at least once a year. The <a href="https://www.nice.org.uk/guidance/ng87/chapter/Recommendations" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">NG87 recommendations</a> were last updated on 24 November 2026. Last checked: 2 December 2026.
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>During titration (1.7.26).</strong> Symptoms, impairment and side effects &quot;should be recorded at baseline and at each dose change, using standard scales&quot;. NICE adds: &quot;Review progress regularly (for example, by weekly telephone contact) with a specialist.&quot;</li>
                <li><strong>Throughout treatment (1.8.1 and 1.8.3).</strong> Monitor how well medication works and its side effects, and consider standard rating scales &quot;throughout the course of treatment&quot;.</li>
                <li><strong>Patients recording side effects (1.8.2).</strong> &quot;Encourage people taking medication for ADHD to monitor and record their adverse effects&quot;, for example with a checklist.</li>
                <li><strong>Follow-up for everyone (1.8.4).</strong> Review &quot;according to the severity of their condition, regardless of whether or not they are taking medication&quot;.</li>
                <li><strong>Annual review (1.10.1).</strong> Review medication &quot;at least once a year&quot;, including how well it works &quot;throughout the day&quot; and its &quot;impact on education and employment&quot;.</li>
              </ul>
              <br />
              <p className="blog-body">
                So NICE expects standard scales, and contact between appointments during titration. The Fonagy review agrees: limited long-term evidence &quot;reinforces the importance of ongoing outcome monitoring and regular review in routine practice&quot; (page 150). <Link href="/blog/adhd-and-medication" className="text-blue-600 hover:underline">Medication works better with support around it</Link>, and your data should show that support.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Should Clinics Measure Symptoms or Day-to-Day Functioning?</h2>
              <p className="blog-body">
                Clinics should measure both, because symptoms and functioning move at different speeds. The 2024 ACOS paper notes that medication &quot;can remediate symptoms quickly&quot;. Patterns of daily functioning, built up over years, can take longer to change.
              </p>
              <br />
              <br />
              <p className="blog-body">
                The Fonagy review gives day-to-day life equal weight. It says gains in emotional regulation, relationships and quality of life &quot;may be just as important as changes in ADHD symptoms themselves&quot; (page 148). The CADDRA toolkit notes the WFIRS has no items that repeat ADHD symptoms, so the two can be tracked separately. For the patient&apos;s view, see <Link href="/blog/adhd-diagnosis-not-symptom-reduction" className="text-blue-600 hover:underline">what actually helps after an ADHD diagnosis</Link>.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">How Often Should ADHD Outcomes Be Measured?</h2>
              <p className="blog-body">
                Measure ADHD outcomes at baseline, at each dose change, at regular reviews, at the annual review, and between appointments. Here is a practical rhythm, with what NICE asks for at each point:
              </p>
              <ol className="list-decimal ml-8 blog-body space-y-3">
                <li><strong>Baseline, before treatment starts.</strong> NICE: record symptoms, impairment and side effects. A practical set: ASRS, WFIRS-S, PHQ-9, GAD-7 and a CGI-S rating. Add the AAQoL for quality of life.</li>
                <li><strong>Titration, at each dose change.</strong> NICE: the same records at every dose change, plus regular reviews, for example weekly by phone. A practical set: ASRS, a side effect check and a CGI-I rating.</li>
                <li><strong>Once the dose is stable.</strong> NICE: follow-up based on severity, with no fixed interval. Our suggestion: repeat the baseline set every few months, so every patient has paired scores.</li>
                <li><strong>Annual review.</strong> NICE: at least once a year. A practical set: the full baseline set again, so you can compare year on year.</li>
                <li><strong>Between appointments.</strong> NICE: encourage patients to record side effects. A practical set: short check-ins on mood, sleep, side effects and whether medication was taken.</li>
              </ol>
              <br />
              <p className="blog-body">
                Keep the core set small, and use it every time. Across mental health services, the Fonagy review found services &quot;considerably better at collecting outcome measures than at using them&quot; (page 340).
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Why Does Measuring Only at Appointments Miss Most of the Picture?</h2>
              <p className="blog-body">
                Measuring only at appointments misses most of the picture because ADHD is lived every day, and appointments are weeks apart. A score on the day shows one moment. Side effects, missed doses and hard weeks mostly happen in between.
              </p>
              <br />
              <br />
              <p className="blog-body">
                That is why NICE suggests weekly contact during titration. NICE also asks clinics to monitor changes in sleep pattern, for example with a sleep diary. See our guides to <Link href="/blog/adhd-sleep-foundation" className="text-blue-600 hover:underline">ADHD and sleep</Link> and <Link href="/blog/adhd-and-anxiety-gang-up" className="text-blue-600 hover:underline">why ADHD and anxiety feed each other</Link>. Short check-ins turn a few scattered scores into a trend. They show you when to step in early. Tracking how patients are doing between visits is just good duty of care.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">How Should Clinics Handle ADHD Outcome Data?</h2>
              <p className="blog-body">
                Handle ADHD outcome data so a commissioner or inspector could rely on it: labelled, consented, separated by funding, and paired over time.
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Label who completed it.</strong> The ACOS study found patients rated some problems lower than clinicians did, including alcohol and drug use, self-harm and low mood. Keep self-report and clinician ratings apart.</li>
                <li><strong>Get consent to share.</strong> If patients send data from home or an app, make sure they have agreed to share it, and that they can stop.</li>
                <li><strong>Report NHS-funded and private patients separately.</strong> The Fonagy review recommends this for referrals, waiting times and outcomes (page 445).</li>
                <li><strong>Use the national data set for NHS-funded work.</strong> NHS England&apos;s guidance says data should go into the national data sets, such as the Mental Health Services Data Set (MHSDS). The Fonagy review recommends extending the MHSDS to cover &quot;functioning, participation and outcomes across all providers&quot; (page 430).</li>
                <li><strong>Pair your scores and share them back.</strong> Every baseline needs a follow-up. In children&apos;s services, the Fonagy review found measurement worked best when results went back to clinicians and families (page 341).</li>
              </ul>
              <br />
              <h2 className="blog-subheader">How Can Clinics Collect Outcome Data Between Appointments?</h2>
              <p className="blog-body">
                Clinics collect outcome data between appointments with short, regular check-ins by phone, online form or app. Ask a few quick questions often, about mood, sleep, focus, anxiety, side effects and medication taken. Repeat your symptom scale at set points so it lines up with clinic data. The obvious fix is to hire staff to phone every patient each week. It&apos;s not going to scale.
              </p>
              <br />
              <br />
              <h2 className="blog-subheader">Where Does Romi Fit?</h2>
              <p className="blog-body">
                Romi gives clinics outcome data between appointments, without adding a minute of clinician time. At its core, Romi is an executive function assistant. It is built to help adults with ADHD function better and feel better, every day, from the moment they&apos;re diagnosed.
              </p>
              <ul className="list-disc ml-8 blog-body space-y-2">
                <li><strong>Daily check-ins between appointments.</strong> Patients log mood, sleep, focus, anxiety and whether they took their medication. Every time a patient uses Romi, we&apos;re quietly collecting outcome data.</li>
                <li><strong>Symptom check-ins using ASRS questions.</strong> ADHD symptom check-ins sit alongside the scales you already use in clinic.</li>
                <li><strong>Consent, and no AI interpretation.</strong> Patients choose whether to share their data with your clinic. Nothing is interpreted by AI: you see what patients entered, as self-reported data.</li>
                <li><strong>Daily support, with standards you can check.</strong> Help with planning the day, starting tasks, routines, sleep and overwhelm, at any hour. Romi is registered with the MHRA as a Class I medical device. It meets NHS standards for clinical safety (DCB0129), digital health technology (DTAC) and data security (DSPT).</li>
              </ul>
              <br />
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 my-8 shadow-md">
                <p className="blog-body text-lg leading-relaxed">
                  <strong>Want outcome data between appointments?</strong> See <Link href="/romiforclinics" className="text-blue-600 hover:underline font-semibold">how Romi works for ADHD clinics</Link> and book a 20-minute call. We will show you how clinics give every patient daily support after diagnosis, and the outcome data to show how they are doing.
                </p>
              </div>
              <br />
              <p className="blog-body">
                For what patients need in the months after diagnosis, read <Link href="/blog/post-diagnostic-support-for-adhd" className="text-blue-600 hover:underline">what post-diagnostic support for ADHD is</Link>.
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

export default AdhdOutcomeMeasuresAdultsBlog;
