import { PrintableShell } from '@/app/components/ds/PrintableShell'
import type { PrintableTemplateMeta } from '@/lib/printable-editor/types'

export default function PrintableToolPage({
  template,
  ogImagePath,
}: {
  template: PrintableTemplateMeta
  ogImagePath: string
}) {
  return <PrintableShell template={template} ogImagePath={ogImagePath} />
}
