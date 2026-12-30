import { useState } from 'react'
import corporateConsultancyImage from './assets/corporate-consultancy-meeting.jpeg'
import facilitatedConflictImage from './assets/facilitated-conflict-discussion.jpeg'
import mediationAgreementImage from './assets/mediation-agreement-meeting.jpeg'

type Sector = {
  id: string
  title: string
  intro: string
  items: string[]
}

const sectors: Sector[] = [
  {
    id: 'property',
    title: 'Property, Real Estate and Built Environment Professionals',
    intro:
      'Property transactions, land ownership and construction projects often involve complex interests and relationships. We work alongside property and built-environment professionals to provide practical pathways for addressing disagreements before they escalate into costly and prolonged disputes. Through professional referrals, mediation and collaborative engagement, we help protect investments, preserve business relationships and promote smoother property and construction dealings.',
    items: [
      'Land surveyors',
      'Registered valuers',
      'Auctioneers and auctioneering firms',
      'Real estate agents and property consultants',
      'Property managers, landlords and property owners',
      'Property developers and estate management companies',
      'Architects, engineers and quantity surveyors',
      'Construction companies and contractors',
    ],
  },
  {
    id: 'financial',
    title: 'Financial, Accounting and Credit Management Professionals',
    intro:
      'Financial relationships are built on trust, accountability and clear obligations. When disagreements arise, they can affect business continuity, institutional confidence and long-standing client relationships. Kestone collaborates with financial and credit management professionals to promote constructive negotiations, appropriate mediation and mutually acceptable settlements.',
    items: [
      'Accountants and auditors',
      'Tax consultants and financial advisers',
      'SACCOs and cooperative societies',
      'Banks and microfinance institutions',
      'Debt recovery and credit management firms',
      'Insolvency practitioners, receivers and liquidators',
    ],
  },
  {
    id: 'corporate',
    title: 'Corporate, Business and Commercial Professionals',
    intro:
      'Successful businesses depend not only on sound commercial decisions but also on strong relationships between partners, clients, suppliers and stakeholders. We partner with businesses and corporate professionals to make conflict management an integral part of sustainable business operations through commercial mediation, ADR consultancy, professional referrals and tailored training.',
    items: [
      'Chambers of commerce and business associations',
      'Corporate organizations and private companies',
      'Small and medium-sized enterprises (SMEs)',
      'Business and management consultants',
      'Company secretaries',
      'Corporate governance professionals',
      'Procurement and supply chain professionals',
      'Entrepreneurs and business networks',
    ],
  },
  {
    id: 'employment',
    title: 'Employment, Human Resource and Workplace Professionals',
    intro:
      'A productive workplace is founded on trust, communication and mutual respect. We work with employers and human resource professionals to foster healthier workplace environments through mediation, negotiation support and conflict-management training, turning workplace disagreements into opportunities for dialogue and improved working relationships.',
    items: [
      'Human resource consultants',
      'Recruitment and employment agencies',
      'HR departments and employee relations professionals',
      'Employers and business management teams',
      'Labour relations consultants',
      'Workplace training and organizational development professionals',
    ],
  },
  {
    id: 'insurance',
    title: 'Insurance, Healthcare and Professional Service Providers',
    intro:
      'In service-oriented industries, trust and client satisfaction are essential to lasting success. We collaborate with service providers to promote constructive engagement, facilitate appropriate mediation and strengthen internal conflict-management practices, helping organisations and stakeholders find practical solutions while maintaining professional relationships.',
    items: [
      'Insurance companies and insurance brokers',
      'Insurance assessors and loss adjusters',
      'Healthcare institutions and hospitals',
      'Medical and healthcare administrators',
      'Transport and logistics companies',
      'Hospitality and educational service providers',
      'Funeral service providers',
    ],
  },
  {
    id: 'legal',
    title: 'Legal, Justice and Access-to-Justice Institutions',
    intro:
      'Access to justice is strengthened when people have appropriate, accessible and effective avenues for resolving disputes. We collaborate with justice-sector institutions, legal aid organisations and access-to-justice stakeholders to promote awareness and appropriate use of alternative dispute resolution, complementing existing justice mechanisms while respecting professional boundaries and institutional mandates.',
    items: [
      'Legal aid organizations',
      'Human rights organizations',
      'Justice-sector institutions',
      'Community justice programmes',
      'Professional associations',
      'Access-to-justice organizations',
      'Public legal education initiatives',
    ],
  },
  {
    id: 'ngo',
    title: 'Non-Governmental and Development Organizations',
    intro:
      'Sustainable development flourishes where communities are peaceful, institutions are responsive and people can resolve their differences constructively. We partner with NGOs, development agencies and civil society organizations to integrate mediation, dialogue and conflict management into programmes that advance social development, peacebuilding and social cohesion.',
    items: [
      'Non-governmental organizations (NGOs)',
      'Civil society organizations',
      'International development organizations',
      'Foundations and charitable organizations',
      'Community development organizations',
      'Human rights organisations',
      'Peacebuilding organisations',
    ],
  },
  {
    id: 'community',
    title: 'Community, Faith-Based and Social Development Institutions',
    intro:
      'Strong communities are built on understanding, cooperation and peaceful coexistence. We work with community-based organisations, faith institutions, local leaders and social development professionals to promote dialogue and address conflicts at their roots through community mediation, facilitated dialogue, referrals and capacity-building initiatives.',
    items: [
      'Community-based organisations (CBOs)',
      'Faith-based organisations',
      'Religious institutions',
      'Community leaders and local leadership structures',
      'Peace committees',
      'Social workers',
      'Counsellors and psychologists',
      'Community development practitioners',
    ],
  },
  {
    id: 'education',
    title: 'Educational, Research and Professional Training Institutions',
    intro:
      'The growth of mediation and ADR depends on continuous learning, research and the development of professional capacity. We partner with educational institutions, universities, research organizations and professional bodies to advance knowledge and practical understanding of dispute resolution through collaborative training, seminars, workshops, research and professional development programmes.',
    items: [
      'Universities and colleges',
      'Research organizations',
      'Professional training institutions',
      'Professional associations',
      'Continuing professional development providers',
      'Educational and vocational training institutions',
    ],
  },
  {
    id: 'adr',
    title: 'Mediation, Arbitration and Alternative Dispute Resolution Professionals',
    intro:
      'The strength of the ADR profession lies in shared expertise, professional integrity and a common commitment to resolving disputes constructively. We value collaboration with independent mediators, arbitrators, negotiators and other ADR practitioners to expand professional networks, exchange knowledge and strengthen service delivery.',
    items: [
      'Independent mediators',
      'Arbitrators',
      'Negotiation practitioners',
      'ADR consultants',
      'Professional mediation associations',
      'Dispute-resolution training providers',
      'Conflict-management specialists',
    ],
  },
]

const approaches = [
  {
    title: 'Referral Partnerships',
    description:
      'We build professional referral networks through which partners connect individuals, businesses and institutions seeking mediation, negotiation and other appropriate ADR services, with a dedicated pathway for addressing disputes that may otherwise strain relationships.',
  },
  {
    title: 'Joint Service Delivery',
    description:
      'We collaborate with professionals and institutions to deliver mediation, training, consultancy and conflict-management assignments, combining complementary expertise to respond to the specific needs of clients and organizations.',
  },
  {
    title: 'Institutional Partnerships',
    description:
      'We work with organizations seeking reliable professional support in mediation, ADR, workplace conflict management and institutional capacity building, including ongoing consultancy and customized training.',
  },
  {
    title: 'Knowledge Exchange and Capacity Building',
    description:
      'We bring together professionals and institutions through seminars, workshops, research, professional training and knowledge-sharing initiatives to strengthen competence and promote wider appreciation of mediation and ADR.',
  },
  {
    title: 'Community Programme Partnerships',
    description:
      'We collaborate with development organizations, community institutions and stakeholders to advance community mediation, peacebuilding, conflict prevention and social cohesion.',
  },
]

const values = [
  'Trust',
  'Professionalism',
  'Integrity',
  'Mutual respect',
  'Shared purpose',
]

interface PartnershipsProps {
  onNavigate: (page: 'enquiries') => void
}

export default function Partnerships({ onNavigate }: PartnershipsProps) {
  const [openId, setOpenId] = useState<string>(sectors[0].id)

  return (
    <main className="partnerships-page">
      <header
        className="academy-hero partnerships-hero"
        style={{
          backgroundImage: `linear-gradient(100deg, rgb(7 26 46 / 94%) 0%, rgb(10 37 64 / 82%) 52%, rgb(10 37 64 / 42%) 100%), url("${corporateConsultancyImage}")`,
        }}
      >
        <div className="home-container academy-hero-inner">
          <p className="academy-kicker">Partnerships &amp; Stakeholders</p>
          <h1>Meaningful partnerships. Lasting solutions.</h1>
          <p>
            At Kestone Mediation Centre and Consultancy, we believe lasting
            solutions are built through meaningful partnerships. We work with
            professionals, businesses, institutions and organizations that share
            our commitment to constructive engagement and effective dispute
            resolution.
          </p>
          <button
            type="button"
            className="home-button home-button-gold"
            onClick={() => onNavigate('enquiries')}
          >
            Partner with Kestone <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
        <div className="academy-hero-accent" aria-hidden="true" />
      </header>

      <section className="academy-overview" aria-labelledby="partnerships-about-title">
        <div className="home-container academy-overview-grid">
          <div>
            <p className="academy-section-kicker">Whom we partner with</p>
            <h2 id="partnerships-about-title">
              Collaboration that turns disagreement into opportunity.
            </h2>
          </div>
          <div className="academy-overview-copy">
            <p>
              Disputes may arise in any profession, business or institution, but
              with the right expertise and a collaborative approach,
              disagreements can become opportunities for understanding,
              resolution and renewed relationships.
            </p>
            <p>
              Through strategic collaboration, professional referrals,
              mediation, training and consultancy, we help our partners navigate
              conflict, safeguard valuable relationships and create an
              environment where businesses and communities can thrive.
            </p>
            <p>
              We value partnerships that go beyond referrals. We seek meaningful
              professional relationships that create mutual value, strengthen
              institutional capacity and make mediation and alternative dispute
              resolution (ADR) more accessible.
            </p>
          </div>
        </div>
        <div className="home-container academy-outcome-list">
          <span><b aria-hidden="true">01</b> Strategic collaboration</span>
          <span><b aria-hidden="true">02</b> Professional referrals &amp; mediation</span>
          <span><b aria-hidden="true">03</b> Training &amp; consultancy</span>
        </div>
      </section>

      <section className="partnerships-directory" aria-labelledby="partnerships-directory-title">
        <div className="home-container">
          <div className="academy-section-heading">
            <div>
              <p className="academy-section-kicker">Partnership directory</p>
              <h2 id="partnerships-directory-title">
                Sectors and stakeholders we work with.
              </h2>
            </div>
            <p>
              We welcome collaboration across professions and institutions. Select
              a sector to see how we work together and who we partner with.
            </p>
          </div>

          <div className="partnerships-layout">
            <div className="partnerships-list">
              {sectors.map((sector, index) => {
                const isOpen = openId === sector.id
                return (
                  <article
                    key={sector.id}
                    className={`partnerships-sector${isOpen ? ' is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="partnerships-sector-toggle"
                      aria-expanded={isOpen}
                      aria-controls={`sector-panel-${sector.id}`}
                      id={`sector-toggle-${sector.id}`}
                      onClick={() => setOpenId(isOpen ? '' : sector.id)}
                    >
                      <span className="partnerships-sector-index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="partnerships-sector-title">{sector.title}</span>
                      <span className="partnerships-sector-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <div
                      id={`sector-panel-${sector.id}`}
                      role="region"
                      aria-labelledby={`sector-toggle-${sector.id}`}
                      className="partnerships-sector-panel"
                      hidden={!isOpen}
                    >
                      <p className="partnerships-sector-intro">{sector.intro}</p>
                      <p className="partnerships-sector-label">
                        Professionals and institutions we work with:
                      </p>
                      <ul className="partnerships-sector-items">
                        {sector.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                )
              })}
            </div>

            <aside className="partnerships-aside" aria-label="Partnership in practice">
              <figure className="partnerships-aside-figure">
                <img
                  src={facilitatedConflictImage}
                  alt="Professionals in a facilitated discussion around a meeting table"
                  loading="lazy"
                />
              </figure>
              <figure className="partnerships-aside-figure">
                <img
                  src={mediationAgreementImage}
                  alt="Partners reaching agreement during a mediation meeting"
                  loading="lazy"
                />
              </figure>
              <div className="partnerships-aside-note">
                <p className="partnerships-aside-note-label">Our commitment</p>
                <p>
                  Strong partnerships are built on trust, professionalism,
                  integrity, mutual respect and shared purpose.
                </p>
                <ul className="partnerships-values">
                  {values.map((value) => (
                    <li key={value}>{value}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="partnerships-approach" aria-labelledby="partnerships-approach-title">
        <div className="home-container">
          <div className="academy-section-heading">
            <div>
              <p className="academy-section-kicker">Our partnership approach</p>
              <h2 id="partnerships-approach-title">
                Flexible ways to collaborate.
              </h2>
            </div>
            <p>
              Every meaningful partnership should create value for all parties
              involved. We offer flexible avenues for collaboration, shaped by
              the expertise, objectives and needs of our partners.
            </p>
          </div>
          <div className="partnerships-approach-grid">
            {approaches.map((approach, index) => (
              <article key={approach.title} className="partnerships-approach-card">
                <span className="partnerships-approach-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{approach.title}</h3>
                <p>{approach.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="partnerships-cta" aria-labelledby="partnerships-cta-title">
        <div className="home-container partnerships-cta-inner">
          <div>
            <p className="academy-section-kicker">Partner with Kestone</p>
            <h2 id="partnerships-cta-title">The best solutions begin with collaboration.</h2>
            <p className="partnerships-cta-copy">
              Whether you represent a professional organization, business,
              institution or community initiative, Kestone welcomes the
              opportunity to explore meaningful ways of working together. Let us
              build stronger professional relationships, resolve disputes
              constructively and create lasting value through mediation and
              alternative dispute resolution.
            </p>
          </div>
          <div className="partnerships-cta-actions">
            <p className="partnerships-cta-motto">
              Promoting Dialogue. Resolving Disputes. Building Lasting
              Relationships.
            </p>
            <button
              type="button"
              className="home-button home-button-gold"
              onClick={() => onNavigate('enquiries')}
            >
              Start a partnership conversation <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
