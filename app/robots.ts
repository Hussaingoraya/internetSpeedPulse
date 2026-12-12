import type {MetadataRoute} from 'next';
import {origin} from '@/lib/content';
export const dynamic='force-static';
export default function robots():MetadataRoute.Robots{
 return {
  rules:[
   {userAgent:'*',allow:'/'},
   {userAgent:'GPTBot',allow:'/'},
   {userAgent:'OAI-SearchBot',allow:'/'},
   {userAgent:'ClaudeBot',allow:'/'},
   {userAgent:'PerplexityBot',allow:'/'},
  ],
  sitemap:`${origin}/sitemap.xml`,
 };
}
