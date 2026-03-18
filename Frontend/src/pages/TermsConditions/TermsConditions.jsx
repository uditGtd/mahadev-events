import React from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import '../PrivacyPolicy/PrivacyPolicy.css';

const TermsConditions = () => {
  return (
    <>
      <PageBanner
        title="Terms & Conditions"
        breadcrumb={[{ label: 'Terms & Conditions' }]}
      />

      <section className="policy-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">

              <p className="policy-updated">Last Updated: March 18, 2026</p>

              <div className="policy-block">
                <h3 className="policy-heading">1. Acceptance of Terms</h3>
                <p className="policy-text">
                  By accessing our website or engaging Mahadev Events ("we," "our," or "us") for any event planning, wedding management, or related services, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">2. Services Offered</h3>
                <p className="policy-text">Mahadev Events provides comprehensive event planning and management services, including but not limited to:</p>
                <ul className="policy-list">
                  <li>Wedding planning and coordination</li>
                  <li>Design, decor, and theme conceptualization</li>
                  <li>Destination wedding management</li>
                  <li>Entertainment and artist booking</li>
                  <li>Vendor management and coordination</li>
                  <li>Hospitality and transportation logistics</li>
                  <li>Budget planning and management</li>
                  <li>Corporate events, birthday parties, and social gatherings</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">3. Booking & Confirmation</h3>
                <ul className="policy-list">
                  <li>All bookings are confirmed only upon receipt of the signed agreement and the advance payment as specified in the proposal.</li>
                  <li>Event dates are reserved on a first-come, first-served basis. A date is not secured until the advance payment is received.</li>
                  <li>The client must provide all necessary event details, preferences, and requirements within the agreed timeline to ensure smooth execution.</li>
                  <li>Any changes to the event scope, date, or venue after confirmation may result in additional charges.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">4. Payment Terms</h3>
                <ul className="policy-list">
                  <li><strong>Advance Payment:</strong> A non-refundable advance of 30% of the total estimated cost is required at the time of booking confirmation.</li>
                  <li><strong>Second Installment:</strong> 40% of the total cost is due 15 days before the event date.</li>
                  <li><strong>Final Payment:</strong> The remaining 30% (or adjusted balance) is due within 7 days after the event.</li>
                  <li><strong>Additional Costs:</strong> Any additional services, last-minute requests, or changes beyond the original scope will be billed separately.</li>
                  <li>Payments can be made via bank transfer, UPI, cheque, or other mutually agreed methods.</li>
                  <li>All prices are in Indian Rupees (INR) unless otherwise stated. GST and applicable taxes will be charged as per government regulations.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">5. Cancellation & Refund Policy</h3>
                <ul className="policy-list">
                  <li><strong>More than 60 days before the event:</strong> 50% of the advance payment will be refunded.</li>
                  <li><strong>30 to 60 days before the event:</strong> 25% of the advance payment will be refunded.</li>
                  <li><strong>Less than 30 days before the event:</strong> No refund will be provided.</li>
                  <li>If Mahadev Events cancels the service due to unforeseen circumstances, a full refund of all payments made will be provided.</li>
                  <li>Postponement of the event is subject to date availability and may incur rescheduling fees.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">6. Client Responsibilities</h3>
                <p className="policy-text">The client agrees to:</p>
                <ul className="policy-list">
                  <li>Provide accurate and complete information for event planning.</li>
                  <li>Make timely decisions regarding vendor selections, designs, menus, and other event elements.</li>
                  <li>Ensure all necessary permissions, licenses, and clearances are obtained for the event venue.</li>
                  <li>Inform Mahadev Events of any dietary restrictions, allergies, or special needs of guests.</li>
                  <li>Cooperate with the event coordination team on the day of the event.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">7. Vendor & Third-Party Services</h3>
                <p className="policy-text">
                  Mahadev Events works with a network of trusted vendors and service providers. While we carefully select and coordinate with vendors, we are not liable for any vendor's failure, negligence, or breach of their individual agreements. Each vendor operates under their own terms and conditions.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">8. Force Majeure</h3>
                <p className="policy-text">
                  Mahadev Events shall not be held liable for any failure or delay in performance due to circumstances beyond our reasonable control, including but not limited to natural disasters, pandemics, government restrictions, strikes, civil unrest, extreme weather conditions, or any other force majeure event. In such cases, we will work with the client to reschedule or adjust the event as feasible.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">9. Intellectual Property & Media Usage</h3>
                <ul className="policy-list">
                  <li>All designs, concepts, themes, and creative work produced by Mahadev Events remain our intellectual property.</li>
                  <li>Photographs and videos captured during events may be used by Mahadev Events for portfolio, website, social media, and marketing purposes unless the client provides a written request to opt out.</li>
                  <li>The client grants Mahadev Events permission to photograph and document the event for promotional use unless otherwise agreed in writing.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">10. Limitation of Liability</h3>
                <ul className="policy-list">
                  <li>Mahadev Events' total liability shall not exceed the total amount paid by the client for the specific event in question.</li>
                  <li>We are not liable for any indirect, incidental, or consequential damages arising from the use of our services.</li>
                  <li>We are not responsible for personal injuries, property damage, or losses occurring at the event venue unless caused directly by our negligence.</li>
                  <li>The client is responsible for obtaining event insurance if desired.</li>
                </ul>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">11. Confidentiality</h3>
                <p className="policy-text">
                  We respect the privacy of our clients. All personal details, event plans, and financial information shared with Mahadev Events will be kept confidential and will not be disclosed to third parties except as necessary for event execution or as required by law.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">12. Dispute Resolution</h3>
                <p className="policy-text">
                  Any disputes arising from these terms or our services shall first be attempted to be resolved through mutual negotiation. If unresolved, the dispute shall be subject to arbitration in accordance with the Arbitration and Conciliation Act, 1996, with the seat of arbitration in Noida, Uttar Pradesh. The courts of Noida shall have exclusive jurisdiction.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">13. Changes to Terms</h3>
                <p className="policy-text">
                  Mahadev Events reserves the right to modify these Terms & Conditions at any time. Updated terms will be posted on our website with a revised date. Continued use of our services after changes constitutes acceptance of the new terms.
                </p>
              </div>

              <div className="policy-block">
                <h3 className="policy-heading">14. Contact Us</h3>
                <p className="policy-text">
                  For any questions regarding these Terms & Conditions, please reach out to us:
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

export default TermsConditions;
