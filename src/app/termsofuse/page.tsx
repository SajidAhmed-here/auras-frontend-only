import type { Metadata } from "next";
import Link from "next/link";

import { CONTACT_EMAIL, EXTENSION, Ext, GAMES, KIDS_APPS, LegalPage, LINKS, UPDATED } from "@/components/LegalPage";
import { getSite } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildMetadata(site, "/termsofuse", {
    title: "Terms of Use",
    description: "The terms that apply to Auras Production apps, games, the Pause & Verify extension and this website.",
  });
}

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
const privacy = <Link href="/privacypolicy">Privacy Policy</Link>;
const list = (items: string[]) => items.join(", ");

export default function TermsOfUsePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      updated={UPDATED}
      intro={
        <>
          <p>
            These Terms of Use (&ldquo;Terms&rdquo;) are an agreement between you and Auras Production (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
            &ldquo;our&rdquo;). They apply to our mobile apps and games, our browser extension and our website at aurasproduction.com
            (together, the &ldquo;Services&rdquo;).
          </p>
          <p>
            By downloading, installing or using any of the Services, you agree to these Terms and to our {privacy}. If you do not
            agree, please do not use the Services.
          </p>
        </>
      }
      sections={[
        {
          id: "services",
          title: "The Services",
          body: (
            <>
              <p>These Terms cover the following products, and any other app that links to this page:</p>
              <ul>
                <li>
                  <strong>Games (Android):</strong> {list(GAMES)}.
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
                Some apps may show additional terms or notices inside the app. Those apply together with these Terms; if they conflict,
                the in-app terms apply to that app.
              </p>
            </>
          ),
        },
        {
          id: "eligibility",
          title: "Children, parents and guardians",
          body: (
            <>
              <p>
                {list(KIDS_APPS)} are designed for young children, and FlipQuest is designed for ages 9 to 12. Children should use the
                Services with the permission and supervision of a parent or guardian. If you are a parent or guardian, you accept these
                Terms on behalf of your child and are responsible for their use of the Services.
              </p>
              <p>
                Our apps for children follow the <Ext href={LINKS.playFamilies}>Google Play Families Policy</Ext>. See our {privacy} for
                how we protect children&rsquo;s privacy.
              </p>
            </>
          ),
        },
        {
          id: "licence",
          title: "Your licence to use the Services",
          body: (
            <>
              <p>
                Subject to these Terms, we grant you a personal, limited, non-exclusive, non-transferable and revocable licence to
                download, install and use our apps and extension on devices you own or control, for your personal, non-commercial
                entertainment and learning.
              </p>
              <p>
                The Services are licensed, not sold. We, and our licensors, keep all rights not expressly granted to you in these Terms.
              </p>
            </>
          ),
        },
        {
          id: "rules",
          title: "Acceptable use",
          body: (
            <>
              <p>When using the Services, you agree not to:</p>
              <ul>
                <li>copy, sell, rent, sublicense, distribute or publish the Services or any part of them;</li>
                <li>
                  decompile, reverse engineer, disassemble or modify the Services, except where applicable law expressly permits it
                  despite this restriction;
                </li>
                <li>remove or alter any copyright, trademark or other notices;</li>
                <li>use cheats, exploits, automation or unauthorised third-party software to interfere with the Services;</li>
                <li>use the Services in any unlawful way, or in a way that could harm us, other users or third parties;</li>
                <li>
                  use {EXTENSION} in a way that breaks Facebook&rsquo;s terms, or to harass, misrepresent or make claims about other
                  people based on its results.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "platforms",
          title: "Google Play, Chrome Web Store and other platforms",
          body: (
            <>
              <p>
                Our apps are distributed through Google Play and our extension through the Chrome Web Store. Your use of those stores
                is governed by their own terms, including the <Ext href={LINKS.playTerms}>Google Play Terms of Service</Ext>, the{" "}
                <Ext href={LINKS.googleTerms}>Google Terms of Service</Ext> and the{" "}
                <Ext href={LINKS.googlePrivacy}>Google Privacy Policy</Ext>. Our apps are also published under the{" "}
                <Ext href={LINKS.playDeveloperPolicy}>Google Play Developer Program Policies</Ext>, and our extension under the{" "}
                <Ext href={LINKS.chromePolicies}>Chrome Web Store program policies</Ext>.
              </p>
              <p>
                These Terms are between you and Auras Production only. Google LLC is not a party to them and is not responsible for the
                Services or their content.
              </p>
            </>
          ),
        },
        {
          id: "purchases",
          title: "Prices and purchases",
          body: (
            <p>
              Our current apps and extension are free to download and contain no in-app purchases. If we offer paid content in the
              future, it will be clearly marked, and purchases will be processed by Google Play under the{" "}
              <Ext href={LINKS.playTerms}>Google Play Terms of Service</Ext>, including its refund rules. Our apps for children will
              not contain purchases aimed at children.
            </p>
          ),
        },
        {
          id: "ads",
          title: "Advertising",
          body: (
            <>
              <p>
                Our current apps do not show ads. If we add advertising to an app, it will be served by Google AdMob under the{" "}
                <Ext href={LINKS.admobPolicies}>AdMob and AdSense program policies</Ext>, the app&rsquo;s Google Play listing will show
                &ldquo;Contains ads&rdquo;, and our {privacy} explains what information advertising uses and your choices.
              </p>
              <p>
                Ads are provided by third parties. We are not responsible for advertisers&rsquo; products, services or websites, and any
                dealings you have with an advertiser are between you and that advertiser. Ads in our apps for children will follow the{" "}
                <Ext href={LINKS.playFamilies}>Google Play Families Policy</Ext> and will never be personalised.
              </p>
            </>
          ),
        },
        {
          id: "pause-verify",
          title: "Pause & Verify results",
          body: (
            <>
              <p>
                {EXTENSION} gives an automated estimate of whether an image or video may have been generated or edited by AI. These
                results are probabilities, not facts: they can be wrong in either direction and should not be your only basis for
                deciding whether content is real, or for any legal, financial, medical or other important decision.
              </p>
              <p>
                {EXTENSION} is an independent product. It is not affiliated with, endorsed by or sponsored by Meta Platforms, Inc. or
                Facebook.
              </p>
            </>
          ),
        },
        {
          id: "ip",
          title: "Intellectual property",
          body: (
            <>
              <p>
                The Services, including their code, design, artwork, characters, sounds, music, text and the Auras Production name and
                logo, are owned by Auras Production or its licensors and are protected by copyright, trademark and other laws.
              </p>
              <p>
                Artwork you create in Color Splash Kids belongs to you and stays on your device. Google Play, Android and Chrome are
                trademarks of Google LLC. Facebook is a trademark of Meta Platforms, Inc. Other names may be trademarks of their
                respective owners.
              </p>
            </>
          ),
        },
        {
          id: "changes-service",
          title: "Updates and availability",
          body: (
            <p>
              We may update, change, suspend or stop offering any of the Services, or any feature, at any time. Updates may be
              required to keep using an app. We do not guarantee that the Services will always be available, error-free or compatible
              with every device. Because game progress is stored only on your device, it may be lost if you clear the app&rsquo;s
              data, uninstall the app or change devices.
            </p>
          ),
        },
        {
          id: "disclaimer",
          title: "Disclaimer",
          body: (
            <p>
              The Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the fullest extent permitted by law, we
              disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose,
              accuracy and non-infringement. Nothing in these Terms limits any rights you have under consumer protection laws that
              cannot be excluded.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Limitation of liability",
          body: (
            <p>
              To the fullest extent permitted by law, Auras Production will not be liable for any indirect, incidental, special,
              consequential or punitive damages, or for any loss of data, progress, profits or goodwill, arising from your use of, or
              inability to use, the Services. Our total liability for any claim relating to the Services is limited to the amount you
              paid us for the Service in question, if any. Nothing in these Terms excludes liability that cannot be excluded by law,
              such as liability for death or personal injury caused by negligence, or for fraud.
            </p>
          ),
        },
        {
          id: "termination",
          title: "Ending these Terms",
          body: (
            <p>
              You can stop using the Services at any time by uninstalling the apps or extension. We may suspend or end your licence if
              you seriously or repeatedly break these Terms. When the licence ends, you must stop using the Services. Sections that by
              their nature should continue, including intellectual property, disclaimer and limitation of liability, survive the end of
              these Terms.
            </p>
          ),
        },
        {
          id: "law",
          title: "Governing law",
          body: (
            <p>
              These Terms are governed by the laws of the country in which Auras Production is established, without regard to its
              conflict-of-law rules. If you are a consumer, you also keep the protection of the mandatory laws of the country where you
              live, and you may bring a claim in your local courts where the law allows. If any part of these Terms is found to be
              unenforceable, the rest remains in effect.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to these Terms",
          body: (
            <p>
              We may update these Terms from time to time. We will post the updated version on this page and change the &ldquo;Last
              updated&rdquo; date. If you continue to use the Services after a change takes effect, you accept the updated Terms.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact us",
          body: <p>If you have questions about these Terms, email Auras Production at {mail}.</p>,
        },
      ]}
    />
  );
}
