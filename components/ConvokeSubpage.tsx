import type {ReactNode} from 'react';
import {Header,Footer,Photo,Label} from './convoke-shared';

type Props={eyebrow:string;title:ReactNode;lead:string;image:string;imageAlt:string;imageCaption?:ReactNode;children:ReactNode;pageClass?:string};

export function ConvokeSubpage({eyebrow,title,lead,image,imageAlt,imageCaption,children,pageClass=''}:Props){return <main id="top" className={`convoke-template ${pageClass}`}><a className="skip" href="#content">Skip to content</a><Header/><section className="section subpage" id="content"><Label>{eyebrow}</Label><div className="split"><div><h1>{title}</h1><p className="lead">{lead}</p></div><figure className="article-hero"><Photo file={image} alt={imageAlt}/>{imageCaption&&<figcaption className="article-hero-caption">{imageCaption}</figcaption>}</figure></div></section>{children}<Footer/></main>}
