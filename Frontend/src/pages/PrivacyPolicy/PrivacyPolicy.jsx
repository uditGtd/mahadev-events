import React from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <>
      <PageBanner
        title="Privacy Policy"
        breadcrumb={[{ label: 'Privacy Policy' }]}
      />

      <section className="policy-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">

              <p className="policy-updated">Last Updated: March 18, 2026</p>

              <div className="policy-block">
                <h3 className="policy-heading">1. Introduction</h3>
                <p className="policy-text">
                  Welcome to Mahadev Events ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our event planning and wedding management services.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">2. Information We Collect</h3>
                <p className="policy-text">We may collect the following types of information:</p>
                <ul className="policy-list">
                  <li><strong>Personal Information:</strong> Name, email address, phone number, and mailing address when you fill out our contact forms or request a quote.</li>
                  <li><strong>Event Details:</strong> Information about your event type, date, venue preferences, guest count, budget, and special requirements shared during consultations.</li>
                  <li><strong>Payment Information:</strong> Billing details processed securely through our third-party payment providers. We do not store your credit/debit card information on our servers.</li>
                  <li><strong>Usage Data:</strong> Browser type, IP address, pages visited, time spent on pages, and other analytical data collected automatically when you browse our website.</li>
                  <li><strong>Media & Photos:</strong> Photographs and videos captured during events, which may be used for portfolio and marketing purposes with your consent.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">3. How We Use Your Information</h3>
                <p className="policy-text">We use the information we collect for the following purposes:</p>
                <ul className="policy-list">
                  <li>To provide, operate, and maintain our event planning services.</li>
                  <li>To communicate with you regarding inquiries, bookings, and event updates.</li>
                  <li>To send you promotional materials, newsletters, and special offers (with your consent).</li>
                  <li>To improve our website, services, and customer experience.</li>
                  <li>To process payments and manage billing.</li>
                  <li>To comply with legal obligations and resolve disputes.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">4. Sharing of Information</h3>
                <p className="policy-text">
                  We do not sell, trade, or rent your personal information to third parties. However, we may share your information with:
                </p>
                <ul className="policy-list">
                  <li><strong>Service Partners & Vendors:</strong> Venues, caterers, decorators, photographers, and other vendors involved in executing your event, strictly on a need-to-know basis.</li>
                  <li><strong>Payment Processors:</strong> Secure third-party payment gateways to process transactions.</li>
                  <li><strong>Legal Authorities:</strong> When required by law, regulation, or legal process.</li>
                  <li><strong>Analytics Providers:</strong> Aggregated, non-personally identifiable data to help us improve our website performance.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">5. Cookies & Tracking Technologies</h3>
                <p className="policy-text">
                  Our website uses cookies and similar tracking technologies to enhance your browsing experience. Cookies are small data files stored on your device. You can control cookie preferences through your browser settings. Disabling cookies may affect certain website functionalities.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">6. Data Security</h3>
                <p className="policy-text">
                  We implement industry-standard security measures to protect your personal information, including SSL encryption, secure servers, and restricted access controls. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">7. Data Retention</h3>
                <p className="policy-text">
                  We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. Event-related data is typically retained for up to 3 years after the event date.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">8. Your Rights</h3>
                <p className="policy-text">You have the right to:</p>
                <ul className="policy-list">
                  <li>Access, update, or delete your personal information.</li>
                  <li>Opt out of marketing communications at any time.</li>
                  <li>Request a copy of the data we hold about you.</li>
                  <li>Withdraw consent for photo/video usage in our marketing materials.</li>
                  <li>Lodge a complaint with a data protection authority if you believe your rights have been violated.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">9. Third-Party Links</h3>
                <p className="policy-text">
                  Our website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">10. Children's Privacy</h3>
                <p className="policy-text">
                  Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child without parental consent, we will take steps to delete that information promptly.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">11. Changes to This Policy</h3>
                <p className="policy-text">
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised "Last Updated" date. We encourage you to review this policy periodically to stay informed about how we protect your information.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">12. Contact Us</h3>
                <p className="policy-text">
                  If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
                </p>
                <ul className="policy-list policy-contact">
                  <li><strong>Email:</strong> hello@mahadevents.com</li>
                  <li><strong>Phone:</strong> +91 98765 43210</li>
                  <li><strong>Address:</strong> Sector 63, Noida, Uttar Pradesh, India</li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;
