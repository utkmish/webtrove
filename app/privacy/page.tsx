import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata = {
    title: "Privacy Policy | Trove",
    description: "Privacy Policy for Trove - Your secure offline document vault.",
};

export default function PrivacyPage() {
    return (
        <LegalPageLayout title="Privacy Policy" lastUpdated="December 2025">
            <section className="space-y-8">
                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Overview</h2>
                    <p className="text-black/70 leading-relaxed">
                        Trove is designed to be offline-first and privacy-focused. Your documents never leave your device.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Data We Collect</h2>
                    <p className="text-black/70 leading-relaxed mb-4">
                        Trove does not collect, transmit, sell, or share your documents or personal data.
                    </p>
                    <ul className="list-disc list-inside text-black/60 space-y-2">
                        <li>No accounts required</li>
                        <li>No analytics SDKs</li>
                        <li>No tracking</li>
                        <li>No cloud sync</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Data Stored On Your Device</h2>
                    <p className="text-black/70 leading-relaxed mb-4">
                        Documents you add are stored locally on your device and encrypted on disk. Trove stores:
                    </p>
                    <ul className="list-disc list-inside text-black/60 space-y-2">
                        <li>Document metadata (title, category, dates)</li>
                        <li>Encrypted document assets (images / pages)</li>
                        <li>Optional on-device OCR text used for search</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Payments (StoreKit)</h2>
                    <p className="text-black/70 leading-relaxed">
                        If you purchase Trove Pro, Apple processes payments using StoreKit. Trove does not receive your full payment details. Apple may collect information according to{" "}
                        <a
                            href="https://www.apple.com/legal/privacy/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gold-dark hover:underline font-medium"
                        >
                            Apple&apos;s Privacy Policy
                        </a>.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Contact</h2>
                    <p className="text-black/70 leading-relaxed">
                        For privacy-related questions, contact us at{" "}
                        <a
                            href="mailto:support@troveapp.com"
                            className="text-gold-dark hover:underline font-medium"
                        >
                            support@troveapp.com
                        </a>
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-black">Changes</h2>
                    <p className="text-black/70 leading-relaxed">
                        We may update this policy from time to time. The &quot;Last updated&quot; date will reflect the latest version.
                    </p>
                </div>
            </section>
        </LegalPageLayout>
    );
}
