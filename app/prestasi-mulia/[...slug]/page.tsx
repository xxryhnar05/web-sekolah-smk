import { redirect } from 'next/navigation'

export default async function PrestasiMuliaRedirectPage({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params
  redirect(`/info-mutu/${slug.join('/')}`)
}
