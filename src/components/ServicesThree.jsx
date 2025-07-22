import React from 'react'
import Ellipes21 from '../assets/img/Ellipes21.svg';
import Ellipes22 from '../assets/img/Ellipes22.svg';
import Nabhlogo from '../assets/img/Nabhlogo.webp'


const ServicesThree = () => {
  return (
    <section className=" relative">
    <img src={Ellipes21} alt="ellipes" className="absolute right-0 -top-[20%]" />
    <img src={Ellipes22} alt="ellopes" className="absolute left-0 top-[20%]" />
    <div className="container">
      <div className=" flex flex-col items-center pt-[80px]">
        <h2 className=" sm:text-fs3xl text-[38px] font-Plus  font-semibold text-center max-w-[1000px]"  data-aos="fade-up">
        Full NABH Certification: Commit to
          <span className="text-[#9064EE]">
          Excellence in Healthcare
          </span>
        </h2>
        <div className=" flex justify-center py-10"  data-aos="fade-up">
          <img src={Nabhlogo} alt="img" className="sm:w-[60%]" />
        </div>
        <h6 className="max-w-[800px] text-lg text-[#323232] text-center pb-[120px]"  data-aos="fade-up">
        Achieve the highest standards in healthcare with Full NABH Certification, a mark of quality and patient safety for hospitals and healthcare facilities. This accreditation ensures your facility meets comprehensive national benchmarks for healthcare delivery, enhancing patient care and organizational efficiency.

Benefits of Full NABH Certification:

Assurance of high-quality patient care and safety
Compliance with national and international healthcare standards
Enhanced credibility and patient trust
Improved operational efficiency and staff performance
Elevate Your Healthcare Facility Today! Commit to excellence and become a benchmark for quality healthcare by achieving Full NABH Certification.
        </h6>
      </div>
      <div className="">
        <div className="max-w-[900px] text-[#323232] text-base space-y-6 pb-20" data-aos="fade-up">
  <h3 className="text-xl font-semibold">What is NABH Certification?</h3>
  <p>NABH is a constituent board of the Quality Council of India (QCI)...</p>

  <h3 className="text-xl font-semibold">Why Choose Full NABH Certification?</h3>
  <ul className="list-disc pl-5 space-y-2">
    <li><strong>High-Quality Patient Care:</strong> Your hospital adopts evidence-based protocols...</li>
    <li><strong>Safety and Risk Management:</strong> Strict compliance with safety norms reduces risks...</li>
    <li><strong>Recognition and Trust:</strong> NABH builds trust with patients, insurers, etc.</li>
    <li><strong>Operational Excellence:</strong> Standardized processes improve efficiency.</li>
    <li><strong>Legal and Regulatory Compliance:</strong> Ensures adherence to healthcare laws.</li>
  </ul>

  <h3 className="text-xl font-semibold">Who Should Apply?</h3>
  <p>Multi-specialty Hospitals, Daycare centers, Teaching Hospitals, and more...</p>

  <h3 className="text-xl font-semibold">Steps to Achieve NABH Accreditation</h3>
  <ol className="list-decimal pl-5 space-y-2">
    <li>Gap Analysis & Planning</li>
    <li>Documentation & Policy Formation</li>
    <li>Staff Training & Capacity Building</li>
    <li>Implementation & Internal Audit</li>
    <li>Apply for NABH</li>
    <li>Assessment & Accreditation</li>
  </ol>

  <h3 className="text-xl font-semibold">Why Choose Us?</h3>
  <ul className="list-disc pl-5">
    <li>Policy drafting & documentation</li>
    <li>Staff training modules</li>
    <li>On-site and virtual audits</li>
    <li>Mock assessments</li>
  </ul>

  <p><strong>Contact us today</strong> to schedule a free consultation.</p>
</div>

      </div>
    </div>
  </section>
  )
}

export default ServicesThree