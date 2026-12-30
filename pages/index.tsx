import Container from '../components/container'
import MoreStories from '../components/more-stories'
import Intro from '../components/intro'
import Layout from '../components/layout'
import { getAllPosts } from '../lib/api'
import { filterByTag } from '../lib/tags'
import Tags from '../components/tags'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { BLOG_NAME, SITE_SHORT_DESC } from '../lib/constants'
import Post from '../types/post'

type Props = {
  allPosts: Post[]
}

const Index = ({ allPosts }: Props) => {
  const { tag } = useRouter().query
  const activeTag = Array.isArray(tag) ? tag[0] : tag
  const tags = Array.from(new Set(allPosts.flatMap((post) => post.tags))).sort()
  const posts = filterByTag(allPosts, activeTag)

  return (
    <>
      <Layout title={BLOG_NAME} description={SITE_SHORT_DESC} path="/" >
        <Head>
          <title>{BLOG_NAME}</title>
        </Head>
        <Container>
          <Intro />
          <Tags tags={tags} activeTag={activeTag} showAll />
          {posts.length > 0 ? (
            <MoreStories posts={posts} />
          ) : (
            <p className="text-center">該当する記事はありません。</p>
          )}
        </Container>
      </Layout>
    </>
  )
}

export default Index

export const getStaticProps = async () => {
  const allPosts = getAllPosts([
    'title',
    'date',
    'tags',
    'slug',
    'author',
    'coverImage',
    'excerpt',
  ])

  return {
    props: { allPosts },
  }
}
