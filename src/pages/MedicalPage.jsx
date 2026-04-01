import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Baby,
  Clock3,
  HeartPulse,
  Home,
  Pill,
  ScanLine,
  Scissors,
  Send,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
  Zap
} from 'lucide-react';
import './MedicalPage.css';

const homeServiceSteps = [
  {
    title: 'Book a Home Visit',
    description: 'Call us or book online. We confirm a doctor visit within 2 hours.'
  },
  {
    title: 'Doctor Arrives at Your Home',
    description: 'Our trained physician brings diagnostics equipment and essential medicines.'
  },
  {
    title: 'Treatment and Follow-Up',
    description: 'Get diagnosed, medicated, and enrolled in a follow-up care plan from home.'
  },
  {
    title: 'Digital Health Report',
    description: 'Receive your diagnosis and prescription report by WhatsApp or email.'
  }
];

const facilityItems = [
  {
    icon: Zap,
    title: '24x7 Emergency Response',
    description: 'Immediate triage with dedicated care staff for urgent conditions, trauma support, and stabilization.'
  },
  {
    icon: ScanLine,
    title: 'Advanced Diagnostics',
    description: 'On-site pathology, digital X-ray, ECG, and rapid reporting to begin treatment in the same visit.'
  },
  {
    icon: Stethoscope,
    title: 'Specialist OPD Clinics',
    description: 'General medicine, pediatrics, gynecology, orthopedics, and ENT under one roof.'
  },
  {
    icon: Scissors,
    title: 'Minor Procedure Unit',
    description: 'Safe setup for suturing, dressing, and same-day procedures with monitored recovery.'
  },
  {
    icon: Pill,
    title: 'Pharmacy and Vaccination',
    description: 'In-house pharmacy plus scheduled immunization and preventive care protocols.'
  },
  {
    icon: HeartPulse,
    title: 'Preventive Health Packages',
    description: 'Customized annual health checkups for individuals, families, and senior citizens.'
  },
  {
    icon: Home,
    title: 'Home Healthcare Service',
    description: 'Certified doctors and nurses visiting homes for elderly care, post-op recovery, and IV support.'
  },
  {
    icon: Baby,
    title: 'Child and Newborn Care',
    description: 'Newborn checkups, growth monitoring, fever management, and pediatric specialist consultations.'
  },
  {
    icon: Activity,
    title: 'Diabetes and Lifestyle Clinic',
    description: 'HbA1c monitoring, insulin guidance, diet counseling, and ongoing blood sugar management.'
  }
];

const keyDepartments = [
  'General Medicine',
  'Pediatrics',
  'Women Wellness',
  'Orthopedic Care',
  'ENT and Allergy',
  'Lifestyle and Diabetes Care',
  'Dermatology',
  'Cardiology',
  'Neurology',
  'Ophthalmology'
];

const whyItems = [
  {
    icon: ShieldCheck,
    title: 'Certified Specialists',
    description: 'All doctors are board-certified with years of practical clinical experience.'
  },
  {
    icon: Clock3,
    title: 'Fast Appointments',
    description: 'Get same-day OPD slots and quick home visit confirmations.'
  },
  {
    icon: Users,
    title: 'Family-Centered',
    description: 'From newborn to senior care, complete family support under one trusted clinic.'
  },
  {
    icon: Send,
    title: 'Digital Reports',
    description: 'Lab results, prescriptions, and reports delivered quickly on phone and email.'
  }
];

const testimonials = [
  {
    name: 'Ramesh Patel',
    type: 'Home Care Patient',
    review:
      'The home visit doctor came quickly when my father had high fever. They diagnosed, treated, and followed up next day. Exceptional support.'
  },
  {
    name: 'Priya Mehta',
    type: 'Pediatric Emergency',
    review:
      'We arrived at midnight for our child. The emergency team was calm, quick, and very kind. Reports were shared before we left.'
  },
  {
    name: 'Suresh Sharma',
    type: 'Annual Wellness Package',
    review:
      'Annual package for my complete family was comprehensive and affordable. Doctors explained every report clearly.'
  }
];

const galleryImages = [
  {
    src: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/1b2e72c118c6fbb6bfb33b5ac3e18079b65467d9.jpg',
    alt: 'Modern clinic reception area'
  },
  {
    src: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/03629a972cda09671603cacbc29ceed065a7cf15.jpg',
    alt: 'Doctor consulting with patients'
  },
  {
    src: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/2a0a814d67562715182ba712d7bb5758ff0e6a5c.jpg',
    alt: 'Pharmacy and support desk'
  },
  {
    src: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/613713d90daf58480b589c8cea5c1822c313afe8.jpg',
    alt: 'Clean treatment hallway'
  },
  {
    src: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/522b1790dfb23d6d0324466e738e9a9fdbca0dd9.jpg',
    alt: 'Patient welcome and waiting area'
  }
];

const MedicalPage = () => {
  const pageRef = useRef(null);

  const heroImage =
    'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/9369b87511b041ba40ea1c8ea49ba3dad39d4090.jpg';
  const homeServiceImage =
    'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/2c83a3aedcd70bd1ab7b593dde2471e732e15f61.jpg';
  const departmentImage =
    'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/e361bd6ab50699a9d17ae54304fadbb336482430.jpg';

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) {
      return;
    }

    const revealElements = pageEl.querySelectorAll('.anim-fade-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) {
      return;
    }

    const counterElements = pageEl.querySelectorAll('.counter[data-target]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const targetElement = entry.target;
          const target = Number(targetElement.getAttribute('data-target') || 0);
          const duration = 1500;
          const startTime = performance.now();

          const animate = (time) => {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            targetElement.textContent = `${Math.floor(target * eased).toLocaleString()}+`;

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(targetElement);
        });
      },
      { threshold: 0.45 }
    );

    counterElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef} className="medical-page">

      <section className="medical-hero">
        <div className="container medical-hero-grid">
          <div>
            <p className="medical-hero-kicker">Krishna Medical Services</p>
            <h1 className="anim-fade-up">Trusted Care for Your Complete Family Health</h1>
            <p className="medical-hero-lead anim-fade-up">
              From your first consultation to full recovery, our clinic is built for speed, safety, and
              deeply personal care at every step.
            </p>

            <div className="medical-hero-actions anim-fade-up">
              <Link to={{ pathname: '/', hash: '#book-now' }} className="btn-primary">
                Book Consultation
              </Link>
              <a href="#facilities" className="btn-outline">Explore Services</a>
            </div>

            <div className="medical-hero-stats anim-fade-up">
              <div>
                <strong className="counter" data-target="12000">0+</strong>
                <span>Patients Treated</span>
              </div>
              <div>
                <strong className="counter" data-target="15">0+</strong>
                <span>Specialist Doctors</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Emergency Care</span>
              </div>
            </div>
          </div>

          <div className="medical-hero-image-wrap anim-fade-up">
            <img src={heroImage} alt="Doctor providing compassionate care" className="medical-hero-image" />
            <div className="medical-hero-badge">
              <span className="status-dot"></span>
              <div>
                <strong>Emergency Ready</strong>
                <p>Available 24 x 7</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="home-service" className="medical-home-service">
        <div className="container">
          <div className="medical-home-grid">
            <div>
              <p className="medical-section-tag">Home Care Service</p>
              <h2 className="medical-section-title anim-fade-up">Medical Help Delivered Right to Your Door</h2>
              <p className="medical-section-desc anim-fade-up">
                Feeling too unwell to travel? Our certified doctors and nurses visit you at home so you get
                clinical-quality care without leaving your bed.
              </p>

              <div className="medical-steps">
                {homeServiceSteps.map((step, index) => (
                  <article key={step.title} className="medical-step-card anim-fade-up">
                    <span>{index + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="anim-fade-up">
              <img src={homeServiceImage} alt="Doctor visiting patient at home" className="medical-home-image" />
            </div>
          </div>
        </div>
      </section>

      <section id="facilities" className="medical-facilities">
        <div className="container">
          <p className="medical-section-tag">Our Facilities</p>
          <h2 className="medical-section-title anim-fade-up">Everything You Need Under One Roof</h2>
          <p className="medical-section-desc anim-fade-up">
            A modern setup with essential clinical infrastructure so patients receive dependable, fast care
            without unnecessary delays.
          </p>

          <div className="medical-facility-grid">
            {facilityItems.map((item) => (
              <article key={item.title} className="medical-facility-card anim-fade-up">
                <div className="medical-facility-icon">
                  <item.icon size={20} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="departments" className="medical-departments">
        <div className="container medical-dept-layout">
          <div className="anim-fade-up">
            <p className="medical-section-tag">Core Departments</p>
            <h2 className="medical-section-title">Integrated Care Through Every Stage</h2>
            <p className="medical-section-desc">
              Our teams coordinate across departments so patients get a clear, connected treatment journey
              from diagnosis to follow-up.
            </p>

            <div className="medical-pill-wrap">
              {keyDepartments.map((department) => (
                <span key={department} className="medical-pill">{department}</span>
              ))}
            </div>

          </div>

          <div className="anim-fade-up">
            <img src={departmentImage} alt="Family consultation with specialist doctor" className="medical-dept-image" />
          </div>
        </div>
      </section>

      <section className="medical-gallery">
        <div className="container">
          <p className="medical-section-tag">Our Clinic</p>
          <h2 className="medical-section-title anim-fade-up">A Space Built for Your Comfort</h2>

          <div className="medical-gallery-grid">
            {galleryImages.map((image) => (
              <div key={image.alt} className="medical-gallery-item anim-fade-up">
                <img src={image.src} alt={image.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="medical-why-us">
        <div className="container">
          <p className="medical-section-tag">Why Krishna Medical</p>
          <h2 className="medical-section-title anim-fade-up">Care That Goes the Extra Mile</h2>
          <p className="medical-section-desc anim-fade-up">
            Every element of our clinic is designed to remove friction and keep patient wellbeing first.
          </p>

          <div className="medical-why-grid">
            {whyItems.map((item) => (
              <article key={item.title} className="medical-why-card anim-fade-up">
                <item.icon size={26} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="medical-testimonials">
        <div className="container">
          <p className="medical-section-tag">Patient Reviews</p>
          <h2 className="medical-section-title anim-fade-up">Words from the Families We Serve</h2>
          <p className="medical-section-desc anim-fade-up">
            Real experiences from patients who trust Krishna Medical for their family health.
          </p>

          <div className="medical-testimonial-grid">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="medical-testimonial-card anim-fade-up">
                <div className="medical-stars" aria-label="5 star rating">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <p>"{testimonial.review}"</p>
                <div className="medical-author">
                  <span>{testimonial.name.charAt(0)}</span>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <small>{testimonial.type}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="medical-cta">
        <div className="container medical-cta-box anim-fade-up">
          <h2>Need Immediate Medical Guidance?</h2>
          <p>
            Our care team is available around the clock to help with appointments, reports,
            home visits, and urgent support.
          </p>
          <div className="medical-cta-actions">
            <Link to={{ pathname: '/', hash: '#book-now' }} className="btn-primary">
              
              Call +91 83840 16898
            </Link>
            <Link to={{ pathname: '/', hash: '#book-now' }} className="btn-outline">
            
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MedicalPage;