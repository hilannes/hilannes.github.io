import type { Metadata } from 'next'
import ShareList from './share-list'

export const metadata: Metadata = { title: '开源工具' }

export default function Page() {
	return <ShareList />
}
