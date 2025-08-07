import Link from 'next/link';
import { ID_QUERY } from '@/sanity/lib/queries';
import { client } from '@/sanity/lib/client';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { formatDate } from '@/lib/utils';
import Image from 'next/image';
import markdownit from 'markdown-it';
import { Skeleton } from '@/components/ui/skeleton';
import View from '@/components/View';

const md = markdownit();
// PPR
export const experimental_ppr = true;

const StartupPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  // const { data: post } = await sanityFetch({ query: ID_QUERY, params });

  const post = await client.fetch(ID_QUERY, { id });
  if (!post) return notFound();

  const parsedPitchContent = md.render(post?.pitch || '');

  return (
    <div>
      <section className='pink_container !min-h-[230px]'>
        <p className='tag'>{formatDate(post?._createdAt)}</p>
        <h1 className='heading'>{post.title}</h1>
        <p className='sub-heading !max-w-5xl'>{post.description}</p>
      </section>

      <section className='section_container'>
        <img
          src={post.image}
          alt='image'
          className='w-full h-auto rounded-3xl'
        />
        <div className='space-y-5 mt-10 max-w-4xl mx-auto'>
          <div className='flex-between gap-5'>
            <Link
              href={`/user/${post.author?._id}`}
              className='flex gap-2 items-center mb-3'
            >
              <Image
                src={post.author.image}
                alt='avatar'
                width={64}
                height={64}
                className='rounded-full drop-shadow-lg h-16 w-16'
              />
              <div>
                <p className='text-20-medium capitalize'>{post.author.name}</p>
                <p className='text-16-medium !text-black-300'>
                  @{post.author.username}
                </p>
              </div>
            </Link>
            <p className='category-tag !h-12 !py-3 '>{post.category}</p>
          </div>
          <h3 className='text-30-bold'>Pitch Details</h3>
          {parsedPitchContent ? (
            <article
              className='prose max-w-4xl font-work-sans break-all'
              dangerouslySetInnerHTML={{ __html: parsedPitchContent }}
            />
          ) : (
            <p className='no-result'>No details provided</p>
          )}
        </div>
        <hr className='divider' />

        {/* editor selected */}
        <Suspense fallback={<Skeleton className='view_skeleton' />}>
          <View id={id} />
        </Suspense>
      </section>
    </div>
  );
};

export default StartupPage;
