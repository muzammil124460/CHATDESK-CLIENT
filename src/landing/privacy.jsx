

const Privacy = () => {
  return (
    <div className="min-h-screen bg-black text-white px-5 py-12 sm:px-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <header className="border-b border-white/10 pb-8 mb-10">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Privacy Policy
          </h1>

          <p className="text-sm text-gray-500 mt-3">
            Last updated: December 21, 2026
          </p>
        </header>

        {/* Introduction */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            1. Introduction
          </h2>
          <p className="text-gray-400 text-sm leading-7">
            Welcome to ChatDesk. Your privacy is important to us.
            This Privacy Policy explains how we collect, use, store,
            and protect your information when you use our platform.
          </p>
        </section>

        {/* Information Collection */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            2. Information We Collect
          </h2>
          <p className="text-gray-400 text-sm leading-7 mb-3">
            We may collect the following information:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-400 text-sm leading-7">
            <li>Name and email address.</li>
            <li>Account and authentication information.</li>
            <li>Messages and chat history.</li>
            <li>Information from connected third-party services.</li>
          </ul>
        </section>

        {/* Usage */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            3. How We Use Your Information
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-400 text-sm leading-7">
            <li>To provide and improve ChatDesk services.</li>
            <li>To authenticate and manage your account.</li>
            <li>To process your requests and conversations.</li>
            <li>To provide third-party integrations.</li>
            <li>To maintain platform security.</li>
          </ul>
        </section>

        {/* Third Party */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            4. Third-Party Integrations
          </h2>
          <p className="text-gray-400 text-sm leading-7">
            ChatDesk allows users to connect services such as Google,
            Gmail, Google Drive, Google Calendar, GitHub, and Notion.
            When you connect these services, ChatDesk may access
            information according to the permissions you grant.
          </p>
          <p className="text-gray-400 text-sm leading-7 mt-3">
            Third-party services have their own privacy policies
            and terms of service.
          </p>
        </section>

        {/* Security */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            5. Data Security
          </h2>
          <p className="text-gray-400 text-sm leading-7">
            We take reasonable measures to protect your information
            against unauthorized access, alteration, or disclosure.
            However, no online service can guarantee complete security.
          </p>
        </section>

        {/* Sharing */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            6. Data Sharing
          </h2>
          <p className="text-gray-400 text-sm leading-7">
            We do not sell your personal information. Information
            may be processed by service providers or shared when
            necessary to provide requested features or comply with
            legal obligations.
          </p>
        </section>

        {/* Retention */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            7. Data Retention and Deletion
          </h2>
          <p className="text-gray-400 text-sm leading-7">
            Your information may be retained for as long as necessary
            to provide our services and meet applicable legal
            requirements. You can contact us to request access to
            or deletion of your personal information.
          </p>
        </section>

        {/* Rights */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            8. Your Privacy Rights
          </h2>
          <p className="text-gray-400 text-sm leading-7">
            Depending on applicable laws, you may have the right
            to access, correct, or request deletion of your
            personal information.
          </p>
        </section>

        {/* Changes */}
        <section className="mb-9">
          <h2 className="text-lg font-semibold mb-3">
            9. Changes to This Policy
          </h2>
          <p className="text-gray-400 text-sm leading-7">
            We may update this Privacy Policy from time to time.
            Any changes will be published on this page with
            an updated revision date.
          </p>
        </section>

        {/* Contact */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-3">
            10. Contact Us
          </h2>
          <p className="text-gray-400 text-sm leading-7">
            If you have questions about this Privacy Policy,
            please contact us:
          </p>
          <p className="text-white text-sm mt-3">
            muzammil@gmail.com
          </p>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-7 text-center">
          <p className="text-gray-600 text-xs">
            © 2026 ChatDesk. All rights reserved.
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Privacy;
