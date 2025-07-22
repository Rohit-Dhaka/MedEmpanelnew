import React from "react";
import PMJAY from "../assets/img/PMJAY-logo.webp";
import Ellipes21 from "../assets/img/Ellipes21.svg";
import Ellipes22 from "../assets/img/Ellipes22.svg";

const AyushmanEmpanelment = () => {
  return (
    <section className="relative bg-white text-[#323232]">
      <img src={Ellipes21} alt="ellipse" className="absolute right-0 -top-[20%]" />
      <img src={Ellipes22} alt="ellipse" className="absolute left-0 top-[20%]" />

      <div className="container mx-auto px-4 pt-[80px]">
        <div className="text-center max-w-[1000px] mx-auto">
          <h2
            className="sm:text-fs3xl text-[38px] max-sm:leading-[52px] font-Plus font-semibold"
            data-aos="fade-up"
          >
            Ayushman Empanelment: Partner with Us{" "}
            <span className="text-[#9064EE]">to Provide Quality Healthcare</span>
          </h2>

          <div className="flex justify-center mt-6" data-aos="fade-up">
            <img src={PMJAY} alt="PMJAY logo" className="sm:w-[60%]" />
          </div>

          <p className="text-lg mt-6 mb-16 max-w-[800px] mx-auto" data-aos="fade-up">
            Join the Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) network and offer
            cashless, paperless treatment to eligible beneficiaries. Empaneling with Ayushman Bharat
            allows healthcare providers to deliver high-quality services while ensuring timely
            government reimbursements.
            <br />
            <br />
            <strong>Benefits of Empanelment:</strong>
            <ul className="list-disc list-inside mt-2 text-left max-w-[700px] mx-auto">
              <li>Access to a large pool of beneficiaries</li>
              <li>Cashless treatment for patients</li>
              <li>Government-backed reimbursement for services</li>
              <li>Enhanced credibility and increased patient footfall</li>
            </ul>
            <br />
            Become an Ayushman Empaneled Hospital Today! Ensure your facility meets the required
            standards and expand your services to support India's mission of accessible healthcare
            for all.
          </p>
        </div>

        <div className="max-w-[1000px] mx-auto space-y-10 pb-20">
          <div>
            <h3 className="text-2xl font-bold text-[#9064EE]"> What is Ayushman Bharat – PM-JAY?</h3>
            <p className="mt-2">
              Ayushman Bharat is a flagship scheme of the Government of India aimed at providing
              financial protection and accessible healthcare to economically disadvantaged families.
              Under PM-JAY:
              <ul className="list-disc list-inside mt-2">
                <li>Health coverage of up to ₹5 lakh per family per year</li>
                <li>Cashless and paperless services at empaneled hospitals</li>
                <li>Over 1,500 procedures including surgeries, diagnostics, and follow-up care</li>
              </ul>
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#9064EE]"> Key Benefits of Empanelment</h3>
            <ul className="list-disc list-inside mt-2">
              <li>Vast patient base and increased reach</li>
              <li>Paperless, cashless service for patients</li>
              <li>Reliable government payments</li>
              <li>Boosted hospital reputation and trust</li>
              <li>Higher patient footfall and revenue</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#9064EE]"> Eligibility Criteria</h3>
            <p className="mt-2">
              Hospitals must meet infrastructure and service standards:
              <ul className="list-disc list-inside mt-2">
                <li>Minimum bed strength (varies by specialty)</li>
                <li>Essential equipment and trained staff</li>
                <li>Biomedical waste and fire safety compliance</li>
                <li>Digital systems for paperless processes</li>
              </ul>
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#9064EE]"> Empanelment Process</h3>
            <ol className="list-decimal list-inside mt-2">
              <li>Online Registration on the HEM portal</li>
              <li>Documentation submission</li>
              <li>District-level inspection</li>
              <li>Approval and MoU signing</li>
              <li>Training on protocol & billing</li>
              <li>Start treating PM-JAY patients</li>
            </ol>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#9064EE]"> Support Services (Optional)</h3>
            <ul className="list-disc list-inside mt-2">
              <li>Help with registration & documentation</li>
              <li>Audit preparation and compliance</li>
              <li>Billing and claim processing setup</li>
              <li>Ongoing technical and policy support</li>
            </ul>
          </div>

          <div className="text-center">
            <h3 className="text-xl font-semibold">Join the Mission for Universal Healthcare</h3>
            <p className="mt-2">
              Becoming an Ayushman Bharat Empaneled Hospital means more than just adding patients —
              it’s a step toward national service. Play your role in making affordable healthcare a
              reality for millions.
              <br />
               <strong>Contact us today</strong> to start your empanelment journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AyushmanEmpanelment;
