import type { Metadata } from 'next';
import { ConvokeSubpage } from '../../components/ConvokeSubpage';
import { Label, Photo } from '../../components/convoke-shared';
import { siteImages } from '../../components/site-images';

const objectives = [
  'To unite and strengthen Nigeria by encouraging traditional rulers to come together, understand each other, generate sound leadership viewpoints and evolve strong cross-cultural ties.',
  'To engender societal reawakening and strengthen the foundation of Nigeria by exploring the invaluable wisdom and proficiency of traditional rulers as critical influencers of national unity, good governance and national development.',
];

const governingCouncil = [
  { role: 'Chairman', name: 'HRM Dr Emmanuel Sideso, Abe 1, JP, OON, Ovie of Uvwie Kingdom, Delta State' },
  { role: 'Programme Chairman', name: 'HRM Alh. Dr Umar Mohammed Atiku, Lamido Akko, Gombe State' },
  { role: 'Secretary General', name: 'HRM Prof. Laz Ekwueme, NNOM, CON, Eze Ijikala, Ezioko, Igwe Oko, Anambra State' },
  { name: 'HRM Edidem Solomon D. Etuk, Paramount Ruler Nsit Ubium, Akwa-Ibom State' },
  { name: 'HRM Oladapo Sunday Oyediran, Onpetu of Ijeru, Oyo State' },
  { name: 'HRM S. O. Ikhumhen, Onojie of Ewatto, Edo State' },
  { name: 'HRM Kalu Kalu Igbu IV, Esq., AICMC, The Enachioken of Abiriba Kingdom, Abia State' },
  { name: 'HRM Igwe Samuel I. Asadu, Ogadagidi, Eze Edem Ani, Chairman, Enugu State Council of Traditional Rulers' },
  { name: 'HRM Igwe Charles Nwoye, Obioha II of Amuri, Enugu State' },
  { name: 'HRM Mustapha Umar, Mustapha II, CON, Emir of Biu, Borno State' },
  { name: 'HRM Eze Sam Agunwa Ohiri of Orodo Kingdom, Imo State' },
  { name: 'HRM Alh. Umar Musa, Uchu Fadan Minzo, the 15th, Sanga, Kaduna State' },
  { name: 'HRM Ehizogie Eluojierior I, JP, Onogie of Igueben & Okaigun, Edo State' },
  { name: 'HRM Alh. Dr Adamu Baba Inusa, Ona of Abaji, FCT' },
  { name: 'HRM Oba Bamidle Ajayi, Elewu of Ewu-Ekiti, Ekiti State' },
];

const foundingFathers = [
  'Late HRM Prof. J. C. Edozien, CFR, former Asagba of Asaba and Summit Governing Council Chairman',
  'Late Alhaji Tijani Abubakar, Tafidan Kano, representative of late Emir of Kano, HRM Alh. Dr Ado Bayero, CFR',
  'Late HRM Dr J. D. Sule Abenga, Ter of Makurdi, representative of late HRM Tor Tiv, HRM Dr Alfred Akawe Torkula',
  'Late HRM Theophilus Princewill, Amachree of Amanyanabo, Rivers State',
  'Late HRM Dr Bello Asuku Ibrahim, Ohi of Adavi, Kogi State',
  'Late HRM Dr Ginger Ibeneme, Igwe Elugwu Achi, Enugu State',
  'Late HRM Abbas Ibrahim Sambo, Kpanti Zing, Taraba State',
];

const aboutGallery = siteImages.about.gallery;

export const metadata: Metadata = {
  title: 'About the Summit',
  description: 'Learn how the National Development Mega-Summit of Traditional Rulers began in Abuja in 2008 and continues to support national unity, peace and cultural understanding.',
  alternates: { canonical: '/aboutus' },
};

export default function AboutUs() {
  return <ConvokeSubpage eyebrow="About the Mega-Summit" title={<>A NATIONAL<br/>CONVERSATION.</>} lead="Nigeria’s most dominant forum of traditional rulers, bringing heritage, leadership and national development into one continuing conversation." image={siteImages.about.hero} imageAlt="Traditional rulers gathered at the Mega-Summit in Abuja">
    <section className="section about-longform"><div className="split heading-row"><h2>BUILT FOR<br/>NATIONAL<br/>UNITY</h2><div className="article-copy"><p>The National Development Mega-Summit of Traditional Rulers, Nigeria&apos;s most dominant forum of traditional rulers, was inaugurated by late President Umaru Musa Yar&apos;Adua at Yar&apos;Adua Centre, Abuja, FCT, on 12 August 2008 as a nation-unifying platform.</p><p>The Mega-Summit brings together traditional rulers from across all states of Nigeria to interact with policymakers and establish friendships among themselves in the interest of national cohesion, peace, security, cultural promotion and economic prosperity.</p><p>Since its inception, 13 editions of the Mega-Summit have been held in Abuja, with scores of delegates coming from most states of the federation.</p></div></div><div className="about-highlight"><strong>13</strong><span>editions held in Abuja since the inaugural gathering in 2008</span><strong>2018</strong><span>10th Summit attended in person by Vice President Prof Yemi Osinbajo, SAN</span></div></section>
    <section className="band about-attendance"><div className="section about-attendance-grid"><div className="image-frame about-attendance-photo"><Photo file={siteImages.about.attendance} alt="Traditional rulers gathered at the Summit" /></div><div><Label>A national institution</Label><div className="heading-row"><h2>AT THE<br/>TABLE</h2><div className="article-copy"><p>The President of the Federal Republic of Nigeria is always represented at the event as Special Guest of Honour. The Vice President, His Excellency Prof Yemi Osinbajo, SAN, attended the 10th Summit in person in 2018 in Abuja. The Senate President, His Excellency Senator Godswill Akpabio, has visited the Summit twice.</p><p>Federal ministers, legislators, heads of Federal agencies and their representatives have also attended to interface meaningfully with the royal fathers. These institutions include ICPC, NAPTIP, IPCR, NIHOTOUR, the Federal Ministry of Culture and Tourism and the Federal Ministry of Justice.</p></div></div></div></div></section>
    <section className="section about-gallery"><div className="about-gallery-heading"><Label>In pictures</Label><p>A living record of the people, heritage and conversations that give the Mega-Summit its meaning.</p></div><div className="about-gallery-grid">{aboutGallery.map((item, index) => <figure key={item.file} className={`${index === 0 ? 'about-gallery-large ' : ''}image-frame`}><Photo file={item.file} alt={item.alt} /><figcaption><strong>{item.title}</strong><span>{item.subtitle}</span></figcaption></figure>)}</div></section>
    <section className="section about-objectives"><Label>Summit core objectives</Label><div className="objective-list">{objectives.map((objective, index) => <article key={objective}><b>0{index + 1}</b><p>{objective}</p></article>)}</div></section>
    <section className="band council-band"><div className="section council-section"><div className="split heading-row"><div><Label>Leadership and stewardship</Label><h2>SUMMIT<br/>GOVERNING<br/>COUNCIL</h2></div><div className="article-copy"><p>The Governing Council brings together traditional rulers from across Nigeria to guide the Summit’s national conversation and stewardship.</p><p>Its members represent the depth and diversity of traditional institutions that the Mega-Summit serves.</p></div></div><div className="council-grid">{governingCouncil.map((member, index) => <article key={member.name}><span>{String(index + 1).padStart(2, '0')}</span>{member.role && <strong>{member.role}</strong>}<p>{member.name}</p></article>)}</div></div></section>
    <section className="section founding-fathers"><div className="split heading-row"><div><Label>In honour of their service</Label><h2>SUMMIT<br/>FOUNDING<br/>FATHERS</h2></div><div className="article-copy"><p>These traditional leaders helped establish the Summit’s foundation and its continuing commitment to national unity, cultural understanding and development.</p></div></div><div className="founding-fathers-grid">{foundingFathers.map((father, index) => <article key={father}><span>{String(index + 1).padStart(2, '0')}</span><p>{father}</p></article>)}</div></section>
    <section className="section about-mission"><div className="split heading-row"><div><Label>Our ultimate dream</Label><h2>MAKE A<br/>DIFFERENCE</h2></div><div className="article-copy"><p className="mission-callout">To make a difference in promoting leadership excellence and national harmony.</p><h3>Core mission</h3><ul><li>Bolstering outstanding societal leadership and economic wellbeing</li><li>Discovering and fostering deeper understanding of national cultural diversity</li><li>Engendering mutual cross-cultural respect, empathy and harmony</li></ul></div></div><div className="approach-grid"><div><span>01</span><h3>Strategic conferencing</h3></div><div><span>02</span><h3>Insightful seminars</h3></div><div><span>03</span><h3>Research and publications</h3></div><div><span>04</span><h3>Tours and exhibitions</h3></div></div></section>
    <section className="section about-cohosts"><Label>Mega-Summit nominal institutional co-hosts</Label><div className="cohost-list"><div><div className="cohost-logo"><Photo className="noa-logo" file="branding/noa-logo.gif" alt="National Orientation Agency logo" /></div><strong>NOA</strong><span>National Orientation Agency</span></div><div><div className="cohost-logo"><Photo className="ncac-logo" file="branding/ncac-logo.jpg" alt="National Council for Arts and Culture logo" /></div><strong>NCAC</strong><span>National Council for Arts and Culture</span></div><div><div className="cohost-logo cohost-mark"><span>TRADWIN</span></div><strong>TRADWIN</strong><span>Traditional Rulers Development and Welfare Initiative</span></div></div></section>
  </ConvokeSubpage>;
}
