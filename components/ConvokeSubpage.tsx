import type {ReactNode} from 'react';
import {Header,Footer,Photo,Label} from './convoke-shared';

type Props={eyebrow:string;title:ReactNode;lead:string;image:string;imageAlt:string;children:ReactNode};

export function ConvokeSubpage({eyebrow,title,lead,image,imageAlt,children}:Props){return <main id="top" className="convoke-template"><a className="skip" href="#content">Skip to content</a><Header/><section className="section subpage" id="content"><Label>{eyebrow}</Label><div className="split"><div><h1>{title}</h1><p className="lead">{lead}</p></div><div className="article-hero"><Photo file={image} alt={imageAlt}/></div></div></section>{children}<Footer/></main>}
