import { Link } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'

export default function NotFoundPage() {
  return (
    <PageShell className="flex items-center justify-center text-center px-4">
      <Seo title="Page not found" description="This page does not exist." noindex />
      <div>
        <p className="text-gold-400 tracking-widest uppercase text-sm mb-3">404</p>
        <h1 className="font-display text-4xl text-white mb-4">This show doesn't exist</h1>
        <Button asChild size="lg"><Link to="/">Back to home</Link></Button>
      </div>
    </PageShell>
  )
}
