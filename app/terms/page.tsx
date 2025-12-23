import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata = {
    title: "Terms of Service | Trove",
    description: "Terms of Service for Trove - Your secure offline document vault.",
};

export default function TermsPage() {
    return (
        <LegalPageLayout title="Terms of Service" lastUpdated="December 2025">
            <section className="space-y-8">
                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Overview</h2>
                    <p className="text-black/70 leading-relaxed">
                        These Terms govern your use of Trove (the &quot;App&quot;).
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">License</h2>
                    <p className="text-black/70 leading-relaxed">
                        Trove is licensed, not sold. You may use the App on Apple-branded devices that you own or control, as permitted by Apple&apos;s App Store Terms.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Offline Vault</h2>
                    <p className="text-black/70 leading-relaxed">
                        Trove stores documents locally on your device. You are responsible for maintaining access to your device and backups (if any).
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Pro Subscription</h2>
                    <p className="text-black/70 leading-relaxed mb-4">
                        Trove Pro may be offered as an auto-renewable subscription.
                    </p>
                    <ul className="list-disc list-inside text-black/60 space-y-2">
                        <li>Payment is charged to your Apple ID account at confirmation of purchase.</li>
                        <li>Subscriptions automatically renew unless canceled at least 24 hours before the end of the current period.</li>
                        <li>You can manage or cancel your subscription in your Apple ID account settings.</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Acceptable Use</h2>
                    <p className="text-black/70 leading-relaxed">
                        You agree not to misuse the App, attempt unauthorized access, or interfere with the App&apos;s security features.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Disclaimer</h2>
                    <p className="text-black/70 leading-relaxed">
                        The App is provided &quot;as is&quot; without warranties of any kind, to the maximum extent permitted by law.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Limitation of Liability</h2>
                    <p className="text-black/70 leading-relaxed">
                        To the maximum extent permitted by law, Trove shall not be liable for indirect, incidental, special, consequential, or punitive damages.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Contact</h2>
                    <p className="text-black/70 leading-relaxed">
                        For questions about these Terms, contact us at{" "}
                        <a
                            href="mailto:support@troveapp.com"
                            className="text-gold-dark hover:underline font-medium"
                        >
                            support@troveapp.com
                        </a>
                    </p>
                </div>
            </section>
        </LegalPageLayout>
    );
}
