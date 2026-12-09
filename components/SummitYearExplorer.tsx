'use client';

import {useState} from 'react';
import {Arrow, Photo} from './convoke-shared';

type Edition = { year:string; title:string; venue:string; description:string; photos:string[]; communique?:string; };

const editions:Edition[] = [
  { year:'2008', title:'Inaugural gathering', venue:'Yar’Adua Centre · Abuja', description:'The inaugural gathering opened the Mega-Summit as a nation-unifying platform for traditional rulers.', photos:['13.jpg','summit-archive/yaradua-centre-rulers.JPG','summit-archive/summit-speakers.JPG'], communique:'/communique/1st%20communique.pdf' },
  { year:'2018', title:'10th edition with Vice President Osinbajo', venue:'Abuja · Merit House', description:'The tenth edition brought traditional rulers and national stakeholders together for another major exchange of ideas and experience.', photos:['summit-archive/11th-summit-flyer.jpg','hero-rulers-3.JPG','hero-rulers-4.JPG'], communique:'/communique/communique_9th.pdf' },
  { year:'11th', title:'11th edition · calendar year to be verified', venue:'Abuja', description:'An archive flyer for the 11th edition is available. The original photograph dates and communiqué will be matched when the historical archive is connected.', photos:['summit-archive/11th-summit-flyer.jpg'] },
  { year:'2026', title:'13th edition', venue:'Yar’Adua Centre · Abuja', description:'The 13th edition was held on 30 November 2026 under the theme “Maximizing the Potentials of Traditional Rulers as Key Influencers of National Prosperity.”', photos:['13th Summit pictures/Copy of DSC_5704.JPG','13th Summit pictures/Copy of DSC_5843.JPG','13th Summit pictures/Copy of DSC_5717.JPG','13th Summit pictures/Copy of DSC_5702.JPG','13th Summit pictures/Copy of DSC_5474.JPG','13th Summit pictures/Copy of DSC_5851.JPG','13th Summit pictures/Copy of DSC_5689.JPG','13th Summit pictures/Copy of DSC_0078(1).JPG','13th Summit pictures/Copy of DSC_5739.JPG','13th Summit pictures/Copy of DSC_0095(1).JPG'], communique:'/communique/13th-national-development-mega-summit-communique.pdf' },
];

const historicalCommuniques = [
  ['1st edition · 2008','/communique/1st%20communique.pdf'],
  ['2nd edition','/communique/2ND%20NATIONAL%20DEVELOPMENT%20SUMMIT%20OF%20TRADITIONAL%20RULERS.pdf'],
  ['3rd edition','/communique/THIRD%20NATIONAL%20DEVELOPMENT%20SUMMIT%20OF%20TRADITIONAL%20RULERS%2030TH.pdf'],
  ['4th edition','/communique/COMMUNIQUE%20ISSUED%20AT%20THE%20FOURTH%20NATIONAL%20DEVELOPMENT%20SUMMIT%20OF%20TRADITIONAL%20RULERS%20HELD%20MARCH%2029.pdf'],
  ['5th edition','/communique/COMMUNIQUE%20ISSUED%20AT%20THE%205th%20NATIONAL%20DEVELOPMENT%20SUMMIT%20OF%20TRADITIONAL%20RULERS%20HELD%20MAY%202.pdf'],
  ['6th edition','/communique/6th.pdf'],
  ['7th edition','/communique/7th.pdf'],
  ['8th edition','/communique/8th.pdf'],
  ['9th edition','/communique/communique_9th.pdf'],
];

export function SummitYearExplorer(){
  const [editionIndex,setEditionIndex]=useState(3);
  const [photoIndex,setPhotoIndex]=useState(0);
  const edition=editions[editionIndex];
  const selectEdition=(next:number)=>{setEditionIndex(next);setPhotoIndex(0)};
  const move=(step:number)=>setPhotoIndex(index=>(index+step+edition.photos.length)%edition.photos.length);
  return <div className="year-explorer">
    <div className="year-timeline" role="tablist" aria-label="Choose a Summit edition">{editions.map((item,index)=><button key={item.year} role="tab" aria-selected={index===editionIndex} className={index===editionIndex?'active':''} onClick={()=>selectEdition(index)}><span>{item.year}</span><small>{item.title}</small></button>)}</div>
    <div className="year-feature"><div className="year-photo"><Photo key={edition.photos[photoIndex]} file={edition.photos[photoIndex]} alt={`${edition.year} Summit photograph ${photoIndex+1}`} priority/><span className="year-photo-count">{String(photoIndex+1).padStart(2,'0')} / {String(edition.photos.length).padStart(2,'0')}</span><div className="year-photo-controls"><button onClick={()=>move(-1)} aria-label="Previous photograph">←</button><button onClick={()=>move(1)} aria-label="Next photograph">→</button></div></div><div className="year-detail"><span className="year-kicker">{edition.year} · Summit archive</span><h3>{edition.title}</h3><p className="year-venue">{edition.venue}</p><p>{edition.description}</p><div className="year-actions"><a className="btn gold" href={edition.communique} download>{edition.year==='2026'?'Download signed communiqué':'Download communique'} <Arrow/></a><span>{edition.photos.length} photographs in this archive</span></div></div></div>
    <div className="year-thumbnails" aria-label={`${edition.year} photo gallery`}>{edition.photos.map((photo,index)=><button key={photo} className={index===photoIndex?'active':''} onClick={()=>setPhotoIndex(index)} aria-label={`View photograph ${index+1}`}><Photo file={photo} alt=""/></button>)}</div>
    <div className="archive-downloads"><div><span className="year-kicker">Communiqué archive</span><h3>Read the record from earlier editions</h3></div><div className="archive-download-list">{historicalCommuniques.map(([label,file])=><a key={file} href={file} download>{label}<Arrow/></a>)}</div></div>
  </div>;
}
