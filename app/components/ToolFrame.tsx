import type { ReactNode } from 'react'
import { ToolShell } from '@/app/components/ds/ToolShell'
import type { ToolDefinition } from '@/lib/tools'

export default function ToolFrame({
  tool,
  children,
}: {
  tool: ToolDefinition
  children: ReactNode
}) {
  return <ToolShell tool={tool}>{children}</ToolShell>
}
