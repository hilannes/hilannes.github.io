import type { Metadata } from 'next'
import ShareList from './share-list'

export const metadata: Metadata = { title: '推荐分享' }

export default function Page() {
	return <ShareList />
}
