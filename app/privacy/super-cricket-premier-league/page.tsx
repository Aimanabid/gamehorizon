import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Super Cricket Premier League Privacy Policy",
  description:
    "How the Super Cricket Premier League mobile game by PlayGame Horizon collects, uses and protects information.",
  path: "/privacy/super-cricket-premier-league",
  keywords: ["Super Cricket Premier League", "privacy policy"],
});

// Static, trusted markup: the policy text for this game.
const POLICY_HTML = `
<p>This privacy policy applies to the Super Cricket Premier League app for mobile devices, together with any related services operated by PlayGame Horizon (SMC-PRIVATE) LIMITED (collectively, the "Application"). PlayGame Horizon (SMC-PRIVATE) LIMITED is hereby referred to as the "Service Provider".</p>

<h2>Information Collection and Use</h2>
<p>You do not need an account to play, and the Application does not ask for your email address, phone number, age or gender. You can type a profile name if you wish; it is stored only on your device and is not sent to the Service Provider. Some information is collected automatically by the Application and by the third-party SDKs built into it:</p>
<ul>
  <li><strong>Approximate location:</strong> your general area, such as your city or country, estimated from your Internet Protocol (IP) address. The Application does not use your precise (GPS) location.</li>
  <li><strong>Device or other IDs:</strong> such as your Android advertising ID, app set ID and app installation IDs.</li>
  <li><strong>User IDs:</strong> identifiers that an advertising partner may assign to you or your device.</li>
  <li><strong>App activity:</strong> such as when you open the Application, how long you use it, your taps, and the ads you view or tap.</li>
  <li><strong>Purchase history:</strong> the in-app products you buy and their price. Payments are handled by Google Play. The Service Provider does not receive your card or bank details.</li>
  <li><strong>App information and performance:</strong> crash logs, diagnostics and other performance data.</li>
  <li><strong>Device information:</strong> such as device model, operating system version, language and time zone.</li>
</ul>
<p>This information is used to:</p>
<ul>
  <li>run the Application and deliver its features;</li>
  <li>understand how the Application is used and improve it;</li>
  <li>find and fix crashes and other problems;</li>
  <li>show ads, including personalized ads where permitted, and measure how they perform;</li>
  <li>prevent fraud, keep the Application secure and meet legal obligations.</li>
</ul>
<p>Your profile name, game progress, coins, gems and settings are stored on your device. If you contact the Service Provider by email, your email address and message are used to reply to you.</p>

<h2>Advertising and tracking technologies</h2>
<p>The Application shows ads. The Application and its third-party SDKs use device identifiers and similar technologies for functionality, analytics and advertising. Where required by applicable law, you are asked for consent before these are used for personalized ads.</p>
<p>You can control advertising in these ways:</p>
<ul>
  <li>Reset or delete your advertising ID in your Android device settings, under Privacy, then Ads. The exact location depends on your device.</li>
  <li>If you gave consent in the Application and want to change it, clear the Application's data in your Android device settings. You will be asked again where consent is required. Clearing the data also erases game progress stored on your device.</li>
  <li>Buying the option to remove ads reduces the ads shown to you. Ads that you choose to watch for a reward may still be available.</li>
</ul>

<h2>Your Rights</h2>
<p>You may request access to, correction of, or deletion of your personal data held by the Service Provider. To exercise these rights, or to withdraw consent where processing is based on consent, contact the Service Provider at playgamehorizon@gmail.com.</p>

<h2>Your California privacy rights (CCPA/CPRA)</h2>
<p>If you are a California resident, you have the right to know what personal information is collected, the right to delete personal information, the right to opt out of the sale or sharing of personal information, and the right to non-discrimination for exercising these rights. To exercise your CCPA/CPRA rights, contact the Service Provider at playgamehorizon@gmail.com.</p>
<p>The Service Provider does not sell your personal information for money. Sharing device identifiers with advertising partners to show personalized ads may count as "sharing" or a "sale" under California law. You can limit this with the advertising controls described above, or by contacting the Service Provider.</p>

<h2>Third Party Access</h2>
<p>The information described above, including device identifiers, approximate location, app activity, purchase history and diagnostics, is collected by or shared with the third parties listed below. It is used for analytics, advertising, fraud prevention, crash reporting and app functionality. This information is not always anonymous, because it can be linked to a device identifier.</p>
<p>These third parties handle information under their own privacy policies:</p>
<ul>
  <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Play Services and Google Play Billing</a></li>
  <li><a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google AdMob</a></li>
  <li><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Google Analytics for Firebase, Firebase Crashlytics and Firebase Remote Config</a></li>
  <li><a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Meta Audience Network</a></li>
  <li><a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" target="_blank" rel="noopener noreferrer">Unity Ads</a></li>
  <li><a href="https://www.pangleglobal.com/privacy/enduser-en" target="_blank" rel="noopener noreferrer">Pangle</a></li>
  <li><a href="https://www.mintegral.com/en/privacy" target="_blank" rel="noopener noreferrer">Mintegral</a></li>
  <li><a href="https://liftoff.io/privacy-policy/" target="_blank" rel="noopener noreferrer">Liftoff (Vungle)</a></li>
</ul>
<p>The Service Provider may also disclose information:</p>
<ul>
  <li>as required by law, such as to comply with a subpoena, or similar legal process;</li>
  <li>when they believe in good faith that disclosure is necessary to protect their rights, protect your safety or the safety of others, investigate fraud, or respond to a government request;</li>
  <li>with trusted service providers who work on their behalf and have agreed to protect the information.</li>
</ul>

<h2>International Data Transfers</h2>
<p>The Service Provider or its third-party service providers may transfer personal data to countries outside your country of residence, including outside the European Economic Area (EEA). Where applicable law requires safeguards for international transfers, the Service Provider will use appropriate mechanisms.</p>
<ul>
  <li>Standard Contractual Clauses (SCCs) approved by the European Commission</li>
  <li>Adequacy decisions or other legally recognized transfer mechanisms</li>
  <li>Your consent, where required and legally permitted</li>
</ul>
<p>Data protection laws in other countries may differ from those in your jurisdiction. Where required by law, the Service Provider will apply appropriate safeguards and obtain any consent required for the transfer.</p>

<h2>Opt-Out Rights</h2>
<p>You can stop further collection of information from your mobile device by uninstalling the Application. Uninstalling will stop the Application from collecting data from your device, but it does not automatically delete information that has already been transmitted to the Service Provider or to third parties.</p>

<h2>Data Retention Policy</h2>
<p>The Service Provider retains personal data based on its necessity for the stated purposes:</p>
<ul>
  <li>Data you send by email: Retained for up to 12 months after your request is resolved, unless longer retention is required by law</li>
  <li>Automatically Collected Data: Retained for up to 24 months from collection, unless longer retention is required for legal compliance</li>
  <li>Aggregated and Anonymized Data: Retained indefinitely as it no longer identifies you</li>
  <li>Data required for legal compliance: Retained as long as required by applicable law</li>
</ul>
<p>The third parties listed above keep information for the periods set out in their own privacy policies.</p>

<h2 id="delete-data">How to Request Deletion of Your Data</h2>
<p>To ask for data from Super Cricket Premier League to be deleted:</p>
<ul>
  <li>Send an email to <a href="mailto:playgamehorizon@gmail.com">playgamehorizon@gmail.com</a> with the subject "Delete my data - Super Cricket Premier League".</li>
  <li>Include your Android advertising ID, so that the data linked to your device can be found. You can see it in your Android device settings, under Privacy, then Ads. Copy it before you reset or delete it.</li>
  <li>The Service Provider may ask you for more information to confirm the request.</li>
</ul>
<p><strong>Data that is deleted:</strong> analytics and app activity data held by the Service Provider that can be linked to your device, and any emails you have sent.</p>
<p><strong>Data that may be kept:</strong> purchase records and other data required by law, for as long as the law requires, and aggregated data that no longer identifies you. Data held by the advertising partners listed above is controlled by them, so you may also need to contact them directly.</p>
<p>To erase the game data on your device, clear the Application's data or uninstall the Application.</p>

<h2>Children</h2>
<p>The Application is intended for players aged 13 and older. It is not directed at children under 13, and the Service Provider does not knowingly collect personal information from them. If the law in your country sets a higher age for consenting to the use of personal data, you need permission from a parent or guardian to use the Application until you reach that age.</p>
<p>If the Service Provider discovers that a child under 13 has provided personal information, it will delete that information from its records. If you are a parent or guardian and believe that your child has provided personal information, please contact the Service Provider at playgamehorizon@gmail.com.</p>

<h2>Security</h2>
<p>The Service Provider is concerned about safeguarding the confidentiality of your information. The Service Provider provides physical, electronic, and procedural safeguards to protect information the Service Provider processes and maintains.</p>

<h2>Data Breach Notification</h2>
<p>If a data breach occurs that affects your personal data, the Service Provider will notify you in accordance with applicable legal requirements, including, where required, providing information about the nature of the breach and the steps being taken to address it.</p>

<h2>Changes</h2>
<p>The Service Provider may update this Privacy Policy from time to time. The Service Provider will notify you of material changes by posting the updated Privacy Policy with an effective date. Where required by law, the Service Provider will seek your consent to material changes before they take effect.</p>
<p>Previous versions of this Privacy Policy will be maintained and made available upon request by contacting the Service Provider at playgamehorizon@gmail.com.</p>
<p>This privacy policy is effective as of 2026-12-13</p>

<h2>Your Consent</h2>
<p>Where processing is based on consent, you provide that consent by affirmatively opting in to the relevant feature or action. You may withdraw consent at any time without affecting processing carried out before withdrawal. Processing based on other lawful bases is carried out as described above.</p>

<h2>Contact Us</h2>
<p>If you have any questions regarding privacy while using the Application, or have questions about the practices, please contact the Service Provider via email at <a href="mailto:playgamehorizon@gmail.com">playgamehorizon@gmail.com</a>.</p>
<hr />
<p>This privacy policy page was generated by <a href="https://app-privacy-policy-generator.nisrulz.com/" target="_blank" rel="noopener noreferrer">App Privacy Policy Generator</a></p>
`;

export default function SuperCricketPrivacyPage() {
  return (
    <div className="pt-16">
      <section className="relative py-20 overflow-hidden grid-pattern">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-black text-4xl sm:text-5xl text-white mb-4">
            Privacy <span className="text-gradient">Policy</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">Super Cricket Premier League</p>
        </div>
      </section>

      <section className="py-16">
        <article
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-300 leading-relaxed break-words space-y-4 [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-white [&_h2]:pt-6 [&_a]:text-brand-secondary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5"
          dangerouslySetInnerHTML={{ __html: POLICY_HTML }}
        />
      </section>
    </div>
  );
}
