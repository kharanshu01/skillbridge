import { Link } from 'react-router-dom'
import Seo from '../../components/Seo.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { SITE } from '../../config/site.js'

const faqs = [
  ['What is SkillBridge?', 'SkillBridge connects students, colleges and organizations through practical challenges. Students complete real tasks, receive reviewer feedback and build a verified Skill Passport.'],
  ['Is SkillBridge an online course platform?', 'No. It does not teach with videos or lectures. It gives students real problems to solve and a way to prove the results.'],
  ['Does it cost anything for students?', 'Students can create an account, apply to challenges and submit work without paying anything.'],
  ['Who can publish challenges?', 'Only organizations that have registered and been verified by the SkillBridge team.'],
  ['How is my work reviewed?', 'The organization that published the challenge scores your work on four criteria (quality, completeness, communication and practical value, each out of 25), writes feedback, and either verifies it or asks for a revision.'],
  ['Is my profile public?', 'No. Your profile is private by default. A public Skill Passport exists only if you switch it on, and it never shows your email.'],
  ['Which files can I upload?', 'PDF, PNG, JPG, ZIP, TXT, Word, PowerPoint and Excel files up to 10 MB. You can also submit links.'],
  ['How does my college see my progress?', 'Your college can invite you by email. It sees your data only after you accept, and you can leave at any time from your settings.'],
  ['Will I get a job or payment from a challenge?', 'Challenges are practical learning projects. SkillBridge does not guarantee jobs or payment. Any terms that apply must be stated by the organization in the challenge description.'],
  ['How do I report a problem with a challenge?', 'Open the challenge while logged in and use the Report link. Our team reviews every report.'],
  ['How do I delete my account or data?', `Email us at ${SITE.email} from your registered address and we will process your request.`],
]

export default function FAQ() {
  return (
    <>
      <Seo title="FAQ | SkillBridge" description="Answers to common questions about SkillBridge for students, colleges and organizations." />
      <PageHeader eyebrow="FAQ" title="Frequently asked questions" />
      <div className="container-page max-w-3xl py-12">
        <div className="space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">{q}</summary>
              <p className="mt-3 text-sm text-muted">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">Still have a question? <Link to="/contact" className="font-semibold text-primary underline">Contact us</Link>.</p>
      </div>
    </>
  )
}
