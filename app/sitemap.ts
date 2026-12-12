import {specializedSlugs} from '@/components/SpecializedTest';
import {caseStudyPath,caseStudyPublic,connectionCaseStudy} from '@/lib/case-study';
import type {MetadataRoute} from 'next';
import {articleModifiedDate} from '@/lib/content-dates';
import {featurePages} from '@/lib/feature-content';
import {articles,pages,origin} from '@/lib/content';
export const dynamic='force-static';

const RECENTLY_UPDATED = new Set(['','blog','contact','tools','servers','disclaimer','key-terms']);

export default function sitemap():MetadataRoute.Sitemap{
 const pagesList:MetadataRoute.Sitemap = [
  '',
  'blog',
  'contact',
  ...Object.keys(pages),
  ...Object.keys(featurePages).filter(path=>!['history','settings'].includes(path)),
  ...articles.map(a=>`blog/${a.slug}`),
 ].map(path=>({
  url:`${origin}/${path?path+'/':''}`,
  lastModified:path.startsWith('blog/')
   ? articleModifiedDate(path.slice(5))
   : RECENTLY_UPDATED.has(path)
    ? '2026-12-12'
    : '2026-11-25',
  changeFrequency:path?'monthly':'weekly',
  priority:path?0.7:1,
 }));

 for(const slug of specializedSlugs){
  pagesList.push({url:origin+`/${slug}/`,lastModified:'2026-12-12',changeFrequency:'monthly',priority:0.8});
 }
 if(caseStudyPublic&&connectionCaseStudy.published){
  pagesList.push({url:origin+caseStudyPath,lastModified:connectionCaseStudy.published});
 }
 return pagesList;
}
