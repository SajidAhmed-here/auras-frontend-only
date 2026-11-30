import type { Metadata } from "next";

import { CONTACT_EMAIL, EXTENSION, Ext, GAMES, KIDS_APPS, LegalPage, LINKS, UPDATED } from "@/components/LegalPage";
import { getSite } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildMetadata(site, "/privacypolicy", {
    title: "Privacy Policy",
    description: "How Auras Production apps, games, the Pause & Verify extension and this website handle your information.",
  });
}

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
const list = (items: string[]) => items.join(", ");

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated={UPDATED}
      intro={
        <>
          <p>
            This Privacy Policy explains how Auras Production (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) handles
            information when you use our mobile apps and games, our browser extension and our website at aurasproduction.com
            (together, the &ldquo;Services&rdquo;).
          </p>
          <p>
            <strong>The short version:</strong> our apps and games do not require an account, and they do not collect, store on our
            servers, sell or share your personal information. Game progress, settings and artwork stay on your own device.
          </p>
        </>
      }
      sections={[
        {
          id: "scope",
          title: "Apps covered by this policy",
          body: (
            <>
              <p>This policy applies to the following Auras Production products, and to any other app that links to this page:</p>
              <ul>
                <li>
                  <strong>Games for all ages (Android):</strong> {list(GAMES)}.
                </li>
                <li>
                  <strong>Learning games for young children (Android):</strong> {list(KIDS_APPS)}.
                </li>
                <li>
                  <strong>Browser extension (Google Chrome):</strong> {EXTENSION}.
                </li>
                <li>
                  <strong>Website:</strong> aurasproduction.com.
                </li>
              </ul>
              <p>
                Apps are distributed through Google Play and the Chrome Web Store. When you download an app, Google processes your
                information under its own terms and the{" "}
                <Ext href={LINKS.googlePrivacy}>Google Privacy Policy</Ext>. We do not receive your Google account details from
                that process.
              </p>
            </>
          ),
        },
        {
          id: "on-device",
          title: "Information that stays on your device",
          body: (
            <>
              <p>Our apps store a small amount of information locally, in the app&rsquo;s private storage on your device, so they can work:</p>
              <ul>
                <li>
                  <strong>Game progress and statistics</strong>, such as levels reached, scores, stars, unlocked items and saved games.
                </li>
                <li>
                  <strong>Settings</strong>, such as sound, music, vibration, difficulty, theme and language choices.
                </li>
                <li>
                  <strong>Artwork you create</strong> in Color Splash Kids, saved in the app&rsquo;s own gallery.
                </li>
              </ul>
              <p>
                This information is never sent to us or to anyone else. You can delete it at any time by using the app&rsquo;s reset
                option (where available), clearing the app&rsquo;s data in your device settings, or uninstalling the app.
              </p>
              <p>
                <strong>Spoken prompts.</strong> Pop &amp; Learn, Hungry Monsters and Starry Dots read words such as colours,
                numbers and letters aloud using the text-to-speech engine built into your device (for example, Speech Services by
                Google). Only the app&rsquo;s own fixed game words are spoken; the apps do not use the microphone and do not record or
                collect your voice. The speech engine is provided by your device maker or Google under their own terms.
              </p>
              <p>
                <strong>Permissions.</strong> Our Android apps request only the vibration permission, used for haptic feedback during
                play. They do not request access to your contacts, location, camera, microphone, photos or files, and they do not
                need an internet connection to play.
              </p>
            </>
          ),
        },
        {
          id: "collect",
          title: "Information we collect",
          body: (
            <>
              <p>
                <strong>Through our apps and games: none.</strong> Our current apps contain no accounts, no sign-in, no analytics, no
                crash-reporting services, no advertising and no in-app purchases, and they make no network requests. We do not collect
                names, email addresses, device identifiers, location or usage data through them.
              </p>
              <p>
                <strong>When you contact us.</strong> If you email us or send a message through our website, we receive your name,
                email address and anything you choose to include. We use this only to reply to you and to keep a record of our
                conversation, and we keep it for as long as needed for that purpose (normally no longer than two years after our last
                contact), unless the law requires us to keep it longer.
              </p>
              <p>
                <strong>When you visit our website.</strong> Our website does not use cookies, analytics, advertising or tracking
                scripts, and its fonts and images are served from our own site. Like any website, our hosting provider automatically
                processes technical information such as your IP address, browser type and the pages requested, in short-lived server
                logs used for security and to deliver the site.
              </p>
            </>
          ),
        },
        {
          id: "advertising",
          title: "Advertising (Google AdMob)",
          body: (
            <>
              <p>
                <strong>Our current apps do not show any ads.</strong> If we add advertising to an app in the future, its Google Play
                listing will show &ldquo;Contains ads&rdquo;, we will update this policy before the change is released, and the
                following will apply to that app.
              </p>
              <p>
                We would use <strong>Google AdMob</strong>, an advertising service provided by Google LLC. To show ads, measure them and
                prevent fraud, the Google Mobile Ads SDK may collect and process information such as:
              </p>
              <ul>
                <li>your device&rsquo;s advertising ID (Android advertising ID);</li>
                <li>your IP address, used to estimate your general location (for example, country or city);</li>
                <li>device information, such as model, operating system version, language and screen size;</li>
                <li>interactions with ads, such as ad views and taps, and app performance and diagnostic data.</li>
              </ul>
              <p>
                This information is collected and used by Google, not by us, under Google&rsquo;s own policies. You can learn more
                here:
              </p>
              <ul>
                <li>
                  <Ext href={LINKS.googlePartnerSites}>How Google uses information from sites or apps that use its services</Ext>
                </li>
                <li>
                  <Ext href={LINKS.googleAdsTech}>How Google uses cookies and identifiers in advertising</Ext>
                </li>
                <li>
                  <Ext href={LINKS.googlePrivacy}>Google Privacy Policy</Ext>
                </li>
                <li>
                  <Ext href={LINKS.admobPolicies}>AdMob and AdSense program policies</Ext>
                </li>
              </ul>
              <p>
                <strong>Your choices.</strong> You can turn off personalised ads and review the ads Google shows you in{" "}
                <Ext href={LINKS.myAdCenter}>Google My Ad Center</Ext>. On Android, you can reset or delete your advertising ID in your
                device settings (usually <em>Settings → Privacy → Ads</em>, or <em>Settings → Google → All services → Ads</em>); see{" "}
                <Ext href={LINKS.advertisingId}>Google&rsquo;s advertising ID help page</Ext>. Deleting the advertising ID stops it
                being used for personalised ads.
              </p>
              <p>
                <strong>Users in the EEA, the UK and Switzerland.</strong> Before any personalised ads are shown, we will ask for your
                consent using a consent message provided by Google, in line with{" "}
                <Ext href={LINKS.euConsentPolicy}>Google&rsquo;s EU user consent policy</Ext>. You can change or withdraw your choice at
                any time from the app&rsquo;s settings.
              </p>
              <p>
                <strong>Apps for children.</strong> Our learning games for young children (listed above) will only ever show ads that
                comply with the{" "}
                <Ext href={LINKS.playFamilies}>Google Play Families Policy</Ext>. In those apps we will:
              </p>
              <ul>
                <li>show no personalised (interest-based) ads and no remarketing;</li>
                <li>
                  mark every ad request for child-directed treatment in AdMob (
                  <Ext href={LINKS.admobChildTreatment}>age treatment / child-directed settings</Ext>);
                </li>
                <li>not collect or transmit the advertising ID or other persistent device identifiers from children;</li>
                <li>
                  use only ad SDKs that have self-certified under Google Play&rsquo;s{" "}
                  <Ext href={LINKS.playFamiliesAdsSdks}>Families Self-Certified Ads SDK Program</Ext>;
                </li>
                <li>show ads that are clearly separated from game content and appropriate for children.</li>
              </ul>
            </>
          ),
        },
        {
          id: "extension",
          title: "Pause & Verify (Chrome extension)",
          body: (
            <>
              <p>
                Pause &amp; Verify checks Facebook images and videos for signs of AI generation before you share them. It has no
                account, no analytics, no tracking and no server of ours.
              </p>
              <ul>
                <li>
                  <strong>Images and video frames</strong> from Facebook posts are analysed <strong>on your device</strong> by a model
                  built into the extension. They are never uploaded to us or anyone else and are not saved.
                </li>
                <li>
                  <strong>Post caption, author name, and your reaction or share</strong> are stored only on your device (Chrome local
                  storage) so the extension&rsquo;s dashboard can show your recent checks. They are deleted automatically after 7 days,
                  and you can delete them at any time from the popup (<em>Settings → Clear All Data</em>).
                </li>
                <li>
                  <strong>Your settings</strong>, such as theme, thresholds and screen-time limit, are stored only on your device.
                </li>
              </ul>
              <p>
                <strong>Network requests.</strong> The extension runs on facebook.com and reads images from Facebook&rsquo;s image servers
                (fbcdn.net) to analyse them on your device. If the detection model is not bundled with your version, it is downloaded
                once from huggingface.co and kept in the browser cache; no personal data is sent in that request. Facebook and Hugging
                Face process those requests under their own policies (
                <Ext href={LINKS.metaPrivacy}>Meta Privacy Policy</Ext>, <Ext href={LINKS.huggingFacePrivacy}>Hugging Face Privacy Policy</Ext>
                ).
              </p>
              <p>
                <strong>Limited Use.</strong> The use of information received from Chrome APIs complies with the{" "}
                <Ext href={LINKS.chromePolicies}>Chrome Web Store User Data Policy</Ext>, including the{" "}
                <Ext href={LINKS.chromeLimitedUse}>Limited Use requirements</Ext>. We do not sell, share or transfer any user data.
              </p>
            </>
          ),
        },
        {
          id: "children",
          title: "Children’s privacy",
          body: (
            <>
              <p>
                Several of our apps are made for children: {list(KIDS_APPS)} are designed for young children, and FlipQuest is
                designed for ages 9 to 12. These apps are built to comply with the{" "}
                <Ext href={LINKS.playFamilies}>Google Play Families Policy</Ext>, the U.S.{" "}
                <Ext href={LINKS.coppa}>Children&rsquo;s Online Privacy Protection Act (COPPA)</Ext> and the EU{" "}
                <Ext href={LINKS.gdpr}>General Data Protection Regulation (GDPR)</Ext>.
              </p>
              <ul>
                <li>We do not knowingly collect any personal information from children.</li>
                <li>Children&rsquo;s apps have no accounts, chat, social features or purchases.</li>
                <li>They do not request location, camera, microphone, contacts or storage permissions.</li>
              </ul>
              <p>
                If you are a parent or guardian and believe your child has sent us personal information (for example, by email), contact
                us at {mail} and we will delete it promptly.
              </p>
            </>
          ),
        },
        {
          id: "sharing",
          title: "How we share information",
          body: (
            <>
              <p>
                We do not sell, rent or trade personal information, and we do not share it for advertising. Because our apps do not
                collect personal information, there is nothing from them to share. We may disclose information we hold (such as an
                email you sent us) only if required by law, to respond to a valid legal request, or to protect the rights, safety and
                security of our users, the public or Auras Production.
              </p>
            </>
          ),
        },
        {
          id: "third-parties",
          title: "Third-party services and links",
          body: (
            <>
              <p>
                Our Services rely on platforms run by other companies, each with its own privacy policy. We encourage you to read
                them:
              </p>
              <ul>
                <li>
                  Google Play and Google services: <Ext href={LINKS.googlePrivacy}>Google Privacy Policy</Ext>,{" "}
                  <Ext href={LINKS.googleTerms}>Google Terms of Service</Ext>, <Ext href={LINKS.playTerms}>Google Play Terms of Service</Ext>
                </li>
                <li>
                  Google AdMob (only in apps that show ads): <Ext href={LINKS.googlePartnerSites}>How Google uses information from apps</Ext>
                  , <Ext href={LINKS.admobPolicies}>AdMob policies</Ext>
                </li>
                <li>
                  Chrome Web Store: <Ext href={LINKS.chromePolicies}>Chrome Web Store program policies</Ext>
                </li>
                <li>
                  Meta (Facebook): <Ext href={LINKS.metaPrivacy}>Meta Privacy Policy</Ext>
                </li>
                <li>
                  Hugging Face: <Ext href={LINKS.huggingFacePrivacy}>Hugging Face Privacy Policy</Ext>
                </li>
              </ul>
              <p>We are not responsible for the privacy practices of these services.</p>
            </>
          ),
        },
        {
          id: "security",
          title: "Data retention and security",
          body: (
            <p>
              Information stored on your device stays there until you delete it, clear the app&rsquo;s data or uninstall the app. Emails
              you send us are kept as described above. We take reasonable technical and organisational measures to protect the
              information we hold, but no method of storage or transmission is completely secure.
            </p>
          ),
        },
        {
          id: "rights",
          title: "Your rights",
          body: (
            <>
              <p>
                Depending on where you live, including under the GDPR, the UK GDPR and U.S. state laws such as the California Consumer
                Privacy Act (CCPA/CPRA), you may have the right to access, correct, delete or receive a copy of your personal
                information, to object to or restrict its processing, and to withdraw consent. We do not sell or share personal
                information as those terms are defined in the CCPA.
              </p>
              <p>
                Because our apps keep data only on your device, you can view and delete it yourself at any time. For information we hold
                (such as emails), contact us at {mail} and we will respond within 30 days. You also have the right to complain to your
                local data protection authority.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: (
            <p>
              We may update this Privacy Policy from time to time, for example when we add a feature or a new app. We will post the
              updated version on this page and change the &ldquo;Last updated&rdquo; date. If a change significantly affects how
              information is handled, such as adding advertising to an app, we will update this policy before the change takes effect.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact us",
          body: (
            <p>
              If you have questions about this Privacy Policy or our privacy practices, or want to make a request about your
              information, email Auras Production at {mail}.
            </p>
          ),
        },
      ]}
    />
  );
}
