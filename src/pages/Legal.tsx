export function TermsPage() {
  return <LegalPage title="Terms of Service" />
}
export function PrivacyPage() {
  return <LegalPage title="Privacy Policy" />
}

function LegalPage({ title }: { title: string }) {
  return (
    <main className="legal-page">
      <div className="legal-card">
        <p className="legal-notice">Placeholder content — requires review and approval by the restaurant owner before publication.</p>
        <h1>{title}</h1>
        <p>This page contains placeholder legal text for {title}. It should be replaced with terms reviewed for the applicable South African legal requirements before the website is published.</p>
        <h2>Website use</h2>
        <p>Visitors use this website subject to applicable laws and reasonable use restrictions.</p>
      </div>
    </main>
  )
}
