import { source } from '@/lib/source';
import { DocsPage, DocsTitle, DocsDescription, DocsBody } from 'fumadocs-ui/page';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { notFound } from 'next/navigation';
type Props={params:Promise<{slug?:string[]}>};
export default async function Page({params}:Props) {
 const page=source.getPage((await params).slug);
 if(!page) notFound();
 const MDX=page.data.body;
 return <DocsPage toc={page.data.toc}><DocsTitle>{page.data.title}</DocsTitle><DocsDescription>{page.data.description}</DocsDescription><DocsBody><MDX components={defaultMdxComponents}/></DocsBody></DocsPage>;
}
export function generateStaticParams(){return source.generateParams();}
export async function generateMetadata({params}:Props){const page=source.getPage((await params).slug);if(!page)notFound();return {title:page.data.title+' | Orbit Docs',description:page.data.description};}