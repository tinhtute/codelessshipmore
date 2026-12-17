"use client"

import NextLink from "next/link"
import { forwardRef } from "react"
import type { LinkComponentProps } from "@/lib/link-provider"

export const AppLink = forwardRef<HTMLAnchorElement, LinkComponentProps>(
  function AppLink({ to, href, ...props }, ref) {
    return <NextLink ref={ref} href={href ?? to ?? "#"} {...props} />
  },
)
