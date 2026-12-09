import { makeBuyerGuideDetail, type Topic } from './sep18-blog';

const published = '2026-09-25';
const topics: Topic[] = [












];

export const sep25BlogPosts = topics.map(t => ({slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:12,published,image:'/thank-you-hero.png'}));
export const sep25BlogDetails = Object.fromEntries(topics.map(t => [t.slug,makeBuyerGuideDetail(t, published)]));
