"use client"

import { useState } from "react"
import { IconLoader2, IconAlertTriangle, IconSettings } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { ProfileList } from "./profile-list"
import { ProfileConfiguration } from "./profile-configuration"
import { useAISettings } from "@/contexts/ai-settings-context"
import { Badge } from "@/components/ui/badge"

export function AISettings() {
  const {
    currentProfile,
    isLoading,
    isFallbackMode,
  } = useAISettings()
  const [selectedProfileForConfig, setSelectedProfileForConfig] = useState<string | null>(null)

  if (isFallbackMode) {
    return (
      <div className="text-center py-12">
        <IconAlertTriangle className="h-12 w-12 mx-auto text-amber-500 mb-4" />
        <h3 className="text-display-sub mb-2">Storage unavailable</h3>
        <p className="text-muted-foreground">
          localStorage is not available. Please enable cookies and local storage in your browser settings.
        </p>
        <p className="text-body text-muted-foreground mt-2">
          Note: Private browsing mode may disable localStorage. Try using a regular browser window.
        </p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <IconLoader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {selectedProfileForConfig ? (
        <ProfileConfiguration
          profileId={selectedProfileForConfig}
          onBack={() => setSelectedProfileForConfig(null)}
        />
      ) : (
        <>
          {/* Profile List - Profile First Flow */}
          <ProfileList onConfigureProfile={setSelectedProfileForConfig} />

          {/* Quick Actions */}
          {currentProfile && (
            <div className="border-t border-border pt-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-card-title">Quick actions</h3>
                  <p className="text-body text-muted-foreground">
                    Current profile: <Badge variant="secondary">{currentProfile.name}</Badge>
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setSelectedProfileForConfig(currentProfile.id)}
                >
                  <IconSettings data-icon="inline-start" className="h-4 w-4 mr-2" />
                  Configure Current Profile
                </Button>
              </div>
            </div>
          )}

          {/* Security Notice */}
          <div className="flex items-start gap-2 rounded-md border border-border bg-[var(--warning-muted)] p-3">
            <span className="h-lh flex shrink-0 items-center">
              <IconAlertTriangle className="h-4 w-4 text-[var(--warning)]" />
            </span>
            <p className="text-body text-foreground">
              API keys are encrypted and stored in your browser using localStorage. They are never sent to our servers.
            </p>
          </div>
        </>
      )}
    </div>
  )
}