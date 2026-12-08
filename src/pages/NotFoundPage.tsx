import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { homePath } from '@/i18n/locale'
import { useLocale, usePageMeta, useT } from '@/i18n/useLocale'

export function NotFoundPage() {
  const t = useT()
  const locale = useLocale()
  usePageMeta(t.meta.homeTitle, t.meta.homeDescription)

  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pb-20 pt-32">
      <p className="font-mono text-xs text-brand-light">404</p>
      <h1 className="display mt-5 text-section text-text">
        {t.notFound.line0}
        <br />
        {t.notFound.line1}
      </h1>
      <p className="mt-6 max-w-md text-base text-text-secondary">{t.notFound.body}</p>
      <div className="mt-10">
        <Button to={homePath(locale)} variant="secondary" leadingIcon={<ArrowLeft size={16} />}>
          {t.notFound.back}
        </Button>
      </div>
    </section>
  )
}
