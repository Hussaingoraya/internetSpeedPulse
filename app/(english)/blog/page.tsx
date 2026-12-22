import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {articles} from '@/lib/content';
import {getGuideVisual} from '@/lib/guide-visuals';
import {readingMinutes} from '@/lib/reading-time';
export const metadata:Metadata={title:'Internet Speed & Wi-Fi Guides',description:'Practical guides to internet speed, Wi-Fi troubleshooting, download and upload, latency and choosing the right connection.',alternates:{canonical:'/blog/'}};
export default function Blog(){return <div className="content-shell"><div className="page-intro"><span className="eyebrow">THE CONNECTION GUIDE</span><h1>Internet speed &amp;<br/>Wi-Fi guides.</h1><p>Practical answers for the internet you use every day.<br/>Start with the basics, or solve the thing slowing you down.</p></div><div className="article-grid blog-grid">{articles.map(a=>{const visual=getGuideVisual(a.slug);return <Link className="article-card" key={a.slug} href={`/blog/${a.slug}/`}><div className="article-thumb"><img src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} loading="lazy" decoding="async"/></div><div className="article-meta"><span>{a.category}</span><span>{readingMinutes(a)} MIN READ</span></div><h2>{a.title}<ArrowUpRight size={20}/></h2><p>{a.description}</p></Link>;})}</div><div className="editorial-note">Clear explanations, stated assumptions. <Link href="/editorial-policy/">Read our editorial policy ↗</Link></div></div>}
