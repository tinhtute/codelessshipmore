"use client"

import { ReactNode, useEffect } from "react"
import { usePageHeader } from "@/components/layout/page-header-context"
import { PageContainer as DesignPageContainer } from "@/components/ui/page-container"

interface PageContainerProps {
  title: string
  description?: string
  children: ReactNode
}

export function PageContainer({ title, description, children }: PageContainerProps) {
  const { setPageHeader } = usePageHeader()

  useEffect(() => {
    setPageHeader({ title, description })
  }, [title, description, setPageHeader])

  return (
    <DesignPageContainer className="flex-1">
      {children}
    </DesignPageContainer>
  )
}
