// pages/project/[id].tsx
import { useRouter } from 'next/router'

export default function ProjectPage() {
  const router = useRouter()
  const { id } = router.query

  return <div>Project ID: {id}</div>
}
