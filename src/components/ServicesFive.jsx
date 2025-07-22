import React from 'react';
import Ellipes21 from '../assets/img/Ellipes21.svg';
import Ellipes22 from '../assets/img/Ellipes22.svg';
import Nabl from '../assets/img/Nabl.webp';

const ServicesFive = () => {
  return (
    <section className="relative">
      <img src={Ellipes21} alt="ellipes" className="absolute right-0 -top-[20%]" />
      <img src={Ellipes22} alt="ellipes" className="absolute left-0 top-[20%]" />
      <div className="container">
        <div className="flex flex-col items-center pt-[80px]">
          <h2 className="sm:text-fs3xl text-[38px] max-sm:leading-[52px] font-Plus font-semibold text-center max-w-[1000px]" data-aos="fade-up">
            NABL Accreditation: Ensuring Excellence{' '}
            <span className="text-[#9064EE]">in Laboratory Standards</span>
          </h2>

          <div className="flex justify-center py-16" data-aos="fade-up">
            <img src={Nabl} alt="img" className="w-[100%]" />
          </div>

          <h6 className="max-w-[800px] text-lg text-[#323232] text-center pb-12" data-aos="fade-up">
            Elevate your laboratory’s quality and reliability with NABL (National Accreditation Board for Testing and Calibration Laboratories) Accreditation. NABL accreditation demonstrates your commitment to maintaining the highest standards in testing, calibration, and laboratory practices, ensuring accurate and trustworthy results.
          </h6>
        </div>

        <div className="max-w-4xl mx-auto text-[#323232] space-y-10 text-base">
          <div>
            <h3 className="text-xl font-semibold text-[#9064EE]"> What is NABL Accreditation?</h3>
            <p>
              NABL is an autonomous body under the <strong>Department for Promotion of Industry and Internal Trade (DPIIT)</strong>, Government of India. It provides third-party accreditation to laboratories that demonstrate compliance with internationally accepted quality and operational standards.
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>Technical competence</li>
              <li>Accurate and valid test results</li>
              <li>Standardized operating procedures</li>
              <li>Reliable calibration and testing systems</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#9064EE]">Key Benefits of NABL Accreditation</h3>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li><strong>Assurance of High-Quality Testing:</strong> Consistent, precise, and evidence-based test results.</li>
              <li><strong>International and National Recognition:</strong> Accepted worldwide under ILAC/APLAC agreements.</li>
              <li><strong>Enhanced Trust and Credibility:</strong> Valued by healthcare providers, corporates, insurers, and patients.</li>
              <li><strong>Operational Efficiency:</strong> Streamlined workflows, fewer errors, improved turnaround time.</li>
              <li><strong>Compliance & Legal Protection:</strong> Helps meet regulatory and legal audit/reporting standards.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#9064EE]">Who Should Apply?</h3>
            <ul className="list-disc list-inside mt-2">
              <li>Diagnostic Laboratories</li>
              <li>Hospital Labs</li>
              <li>Pathology and Microbiology Labs</li>
              <li>Imaging & Radiology Centers</li>
              <li>Calibration and Research Labs</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#9064EE]">📋 Steps to Achieve NABL Accreditation</h3>
            <ol className="list-decimal list-inside mt-2 space-y-1">
              <li>Eligibility Assessment</li>
              <li>Documentation Preparation (Quality Manual, SOPs, QC process)</li>
              <li>Application Submission via NABL portal</li>
              <li>Pre-Assessment Audit</li>
              <li>Final Assessment by NABL assessors</li>
              <li>Accreditation Decision</li>
              <li>Surveillance & Renewal</li>
            </ol>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#9064EE]"> How We Can Help</h3>
            <ul className="list-disc list-inside mt-2">
              <li>Gap analysis and QMS development</li>
              <li>Preparation of SOPs and manuals</li>
              <li>Internal audits & training</li>
              <li>Support in documentation & assessment</li>
              <li>Ongoing compliance management</li>
            </ul>
          </div>

          <div className="text-center pt-10 pb-20">
            <p className="text-lg font-semibold">Demonstrate Your Commitment to Quality</p>
            <p className="mt-2">
              Achieve NABL Accreditation and stand out as a trusted provider of accurate, dependable, and ethical laboratory services. Give your patients and partners confidence in your test results—every time.
            </p>
            <p className="mt-4 font-semibold text-[#9064EE]"> Connect with us today to begin your NABL accreditation journey.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesFive;
