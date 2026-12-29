// Built in as a file named after its content, so a new logo is never hidden behind an old copy kept
// by browsers. public/logo.png stays for share previews and search engines, which need a fixed address.
import builtInLogo from '@/assets/bob_logo.png'
import { useLanding } from '@/features/landing/LandingProvider'

export function Logo({ className, lazy }: { className?: string; lazy?: boolean }) {
  const { branding } = useLanding()
  return <img src={branding.logo || builtInLogo} alt="BOB Talkies" loading={lazy ? 'lazy' : undefined} className={className} />
}
