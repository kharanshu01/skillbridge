import Seo from '../../components/Seo.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { SITE } from '../../config/site.js'

function Doc({ title, seo, sections }) {
  return (
    <>
      <Seo title={`${title} | SkillBridge`} description={seo} />
      <PageHeader title={title} intro={`Last updated: ${SITE.lastUpdated}`} />
      <article className="container-page max-w-3xl space-y-8 py-12">
        {sections.map(([h, paras], i) => (
          <section key={h}><h2 className="text-xl font-bold">{i + 1}. {h}</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">{paras.map((p) => <p key={p}>{p}</p>)}</div></section>
        ))}
      </article>
    </>
  )
}

export const Privacy = () => (
  <Doc title="Privacy Policy" seo="How SkillBridge collects, uses and protects your information." sections={[
    ['Who we are', [`SkillBridge is operated by ${SITE.company}. This policy explains what personal information we handle and why. You can contact us at ${SITE.email}.`]],
    ['Information we collect', ['Account information: your name, email address, role and password. Passwords are handled by our authentication provider and are never visible to us.', 'Profile information you choose to add: college, degree, department, graduation year, skills, interests, a short bio and a profile photo.', 'Activity information: applications, submissions, uploaded files, task progress, reviewer scores and feedback.', 'Organization and institution details: names, websites, descriptions and contact person.', 'Reports you send us and messages you email us.']],
    ['How we use it', ['To run the platform: authenticate you, show challenges, process applications, store submissions and deliver reviews.', 'To keep the platform safe: verify organizations and institutions, handle reports and prevent misuse.', 'To improve SkillBridge using aggregated counts. We do not sell your personal information.']],
    ['Public Skill Passport and consent', ['Your profile is private by default. If you switch on your Skill Passport and choose a public URL, we publish only your name, photo, bio, college details, skills, interests and your verified projects with reviewer score and feedback. Your email is never published. You can switch it off at any time.']],
    ['Who can see your information', ['Organizations can see your name, college details, skills and the email on your account when you apply to their challenge, and your submissions to their challenge.', 'An institution can see your profile, applications and submissions only after you accept its invitation. You can leave from your settings.', 'SkillBridge administrators can access data needed for verification, moderation and support.']],
    ['Storage and security', ['Data is stored with our infrastructure provider, Supabase. Access is controlled with row-level security rules so users can only reach data they are entitled to. Uploaded submission files are private and are opened through short-lived links. No system is perfectly secure, and we cannot guarantee absolute security.']],
    ['Retention and deletion', [`We keep your information while your account is active. To delete your account and data, email ${SITE.email} from your registered address. Reviews of your work may be retained in anonymised form where needed for the integrity of the platform.`]],
    ['Your rights', ['Subject to applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may ask to access, correct or erase your personal data, withdraw consent, and raise a grievance. Write to us at the email below and we will respond within a reasonable time.']],
    ['Children', ['SkillBridge is intended for college students. If you are under 18, please use the platform with the knowledge and consent of a parent or guardian.']],
    ['Changes to this policy', ['We may update this policy. The date at the top shows the latest version, and significant changes will be announced on the platform.']],
    ['Contact', [`${SITE.company}, email: ${SITE.email}.`]],
  ]} />
)

export const Terms = () => (
  <Doc title="Terms and Conditions" seo="The terms for using SkillBridge as a student, organization or institution." sections={[
    ['Acceptance', [`By creating an account or using SkillBridge, operated by ${SITE.company}, you agree to these terms and to our Privacy Policy. If you do not agree, please do not use the platform.`]],
    ['Accounts', ['You must provide accurate information, keep your password confidential and are responsible for activity on your account. You may hold the role of student, organization or institution. Administrator access is granted only by us.']],
    ['Challenges and organizations', ['Organizations must be verified before publishing. Challenges must describe a genuine task, its deliverables, deadline and any terms that apply, including intellectual property and any compensation. Challenges must be of reasonable scope and must not be used to obtain large amounts of free commercial work, to collect personal data unrelated to the task, or to mislead students.', 'SkillBridge does not charge students to apply. Any agreement about payment, internships or jobs is solely between the organization and the student.']],
    ['Student responsibilities', ['Submit your own original work, credit sources, and do not upload anything you do not have the right to share. Do not misrepresent your identity, college or abilities.']],
    ['Content and ownership', ['You keep ownership of the work you submit unless the challenge states otherwise in writing before you apply. By submitting, you allow the organization to view and evaluate your work, and, if you switch on your Skill Passport, allow SkillBridge to display the verified project details you chose to share.']],
    ['Reviews and verification', ['Scores, feedback and verification are the opinion of the reviewing organization. They are not an endorsement by SkillBridge and are not a guarantee of employment, admission or any outcome.']],
    ['Prohibited conduct', ['You must not break the law, harass others, upload malware, scrape or attack the platform, try to access data that is not yours, spam, or post misleading or inappropriate content.']],
    ['Moderation and suspension', ['We may remove challenges, reject or suspend organizations and institutions, or restrict accounts that breach these terms or put others at risk. You can report concerns from any challenge page.']],
    ['Disclaimers and liability', ['SkillBridge is provided on an as-available basis. To the extent permitted by law, we are not liable for indirect or consequential losses, for actions of organizations or users, or for interruptions of the service. Nothing in these terms limits liability that cannot be limited by law.']],
    ['Governing law', ['These terms are governed by the laws of India.']],
    ['Changes', ['We may update these terms. Continued use after an update means you accept the new version.']],
    ['Contact', [`Questions about these terms: ${SITE.email}.`]],
  ]} />
)
