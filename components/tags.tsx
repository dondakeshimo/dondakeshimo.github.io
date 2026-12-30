import Link from 'next/link'

type Props = {
  tags: string[]
  activeTag?: string
  showAll?: boolean
}

const Tags = ({ tags, activeTag, showAll }: Props) => {
  if (!tags.length) return null

  return (
    <nav className="tags" aria-label={showAll ? 'タグで絞り込む' : '記事のタグ'}>
      {showAll && (
        <Link href="/" aria-current={!activeTag ? 'page' : undefined}>すべて</Link>
      )}
      {tags.map((tag) => (
        <Link
          key={tag}
          href={{ pathname: '/', query: { tag } }}
          aria-current={tag === activeTag ? 'page' : undefined}
        >
          #{tag}
        </Link>
      ))}
    </nav>
  )
}

export default Tags
