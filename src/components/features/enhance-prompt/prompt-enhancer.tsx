"use client"

import { useState } from "react"
import { IconCheck, IconCopy, IconSettings, IconSparkles } from "@/components/ui/icons"
import { toast } from "@/components/ui/toaster"

import { useAISettings } from "@/contexts/ai-settings-context"
import { useAI } from "@/hooks/use-ai"
import { useClipboard } from "@/hooks/use-clipboard"
import type { ProviderId } from "@/lib/ai/providers"
import { getPromptOutputFormats, getProviderDisplayName } from "@/lib/tool-ui-config"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

interface PromptEnhancerProps {
  className?: string
}

const targets = [
  "Creative Writing",
  "Coding",
  "Analysis",
  "Research",
  "General Tasks",
  "Business",
  "Education",
]

const availablePrinciples = [
  "Think step-by-step",
  "Use examples",
  "Be specific",
  "Chain of thought",
  "Role-play expert",
]

const tones = ["Professional", "Casual", "Technical", "Friendly"]

export default function PromptEnhancer({ className }: PromptEnhancerProps) {
  const [originalPrompt, setOriginalPrompt] = useState("")
  const [target, setTarget] = useState("General Tasks")
  const [providerId, setProviderId] = useState<ProviderId | undefined>(undefined)
  const [outputFormat, setOutputFormat] = useState("Step-by-step")
  const [principles, setPrinciples] = useState<string[]>([])
  const [tone, setTone] = useState("Professional")
  const [enhancedPrompt, setEnhancedPrompt] = useState("")
  const [showExplanation, setShowExplanation] = useState(false)
  const { copy, isCopying } = useClipboard()
  const { settings } = useAISettings()
  const { generate, isLoading, error } = useAI({ providerId })

  const activeProviderId = providerId ?? settings.enabledProviders[0]
  const activeProviderConfig = activeProviderId ? settings.providers[activeProviderId] : undefined
  const outputFormats = getPromptOutputFormats(target)

  const handleTargetChange = (nextTarget: string) => {
    setTarget(nextTarget)

    const nextOutputFormats = getPromptOutputFormats(nextTarget)
    if (!nextOutputFormats.includes(outputFormat)) {
      setOutputFormat(nextOutputFormats[0])
    }
  }

  const enhancePrompt = async () => {
    if (!originalPrompt.trim()) {
      toast.error("Please enter a prompt to enhance.")
      setEnhancedPrompt("")
      return
    }

    try {
      const providerName = activeProviderId
        ? getProviderDisplayName(activeProviderId)
        : "Default AI Model"

      const systemPrompt = `You are an expert prompt engineer. Your task is to enhance prompts for AI models to get better results.

Target Use Case: ${target}
Target AI Model: ${providerName}
Desired Output Format: ${outputFormat}
Tone: ${tone}
${principles.length > 0 ? `Enhancement Principles: ${principles.join(", ")}` : ""}

Enhance the user's prompt by:
1. Adding clear context and role-based framing appropriate for ${target}
2. Incorporating the desired output format (${outputFormat})
3. Applying the selected tone (${tone})
4. Including any selected enhancement principles
5. Optimizing for the ${providerName}
6. Making the instructions clear, specific, and actionable

IMPORTANT: Keep the core intent of the original prompt intact. Only enhance and clarify, don't change what the user is asking for.

Return ONLY the enhanced prompt, nothing else.`

      const enhanced = await generate({
        prompt: `${systemPrompt}\n\nOriginal prompt to enhance:\n\n${originalPrompt.trim()}`,
        temperature: 0.3,
      })

      setEnhancedPrompt(enhanced)
      toast.success("Prompt enhanced successfully!")
    } catch {
      toast.error(error || "Failed to enhance prompt. Please try again.")
    }
  }

  return (
    <div className={cn("grid h-full gap-6 md:grid-cols-2", className)}>
      <Card className="flex h-full flex-col">
        <CardHeader>
          <CardTitle>Input</CardTitle>
          <CardDescription>Refine the prompt intent, tone, and output structure before sending it to your selected provider.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-4">
          <FieldGroup className="flex-1 gap-4">
            <Field>
              <FieldLabel htmlFor="original-prompt">Your prompt</FieldLabel>
              <Textarea
                id="original-prompt"
                value={originalPrompt}
                onChange={(event) => setOriginalPrompt(event.target.value)}
                placeholder="Enter your prompt here..."
                className="code-pane-editable min-h-[160px] resize-none"
              />
            </Field>

            <Field>
              <FieldLabel>Target use case</FieldLabel>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Target use case">
                {targets.map((option) => (
                  <Button
                    key={option}
                    size="sm"
                    variant={target === option ? "primary" : "outline"}
                    aria-pressed={target === option}
                    onClick={() => handleTargetChange(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </Field>

            <FieldGroup className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="ai-provider">AI provider</FieldLabel>
                <Select
                  value={activeProviderId || ""}
                  onValueChange={(value) => value && setProviderId(String(value) as ProviderId)}
                  placeholder="Select AI provider"
                  className="w-full"
                  aria-label="AI provider"
                >
                  {Object.entries(settings.providers)
                    .filter(([, config]) => config?.enabled)
                    .map(([id]) => (
                      <Select.Option key={id} value={id}>
                        {getProviderDisplayName(id)}
                      </Select.Option>
                    ))}
                </Select>
                {settings.enabledProviders.length === 0 && (
                  <FieldDescription className="flex items-start gap-1.5">
                    <span className="h-lh flex items-center">
                      <IconSettings data-icon="inline-start" />
                    </span>
                    Configure AI providers in <a href="/settings" className="underline underline-offset-4">Settings</a>.
                  </FieldDescription>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="ai-model">Model</FieldLabel>
                <Select
                  value={activeProviderConfig?.model || ""}
                  disabled
                  placeholder="Select provider first"
                  className="w-full"
                  aria-label="AI model"
                >
                  {activeProviderConfig?.model && (
                    <Select.Option value={activeProviderConfig.model}>
                      {activeProviderConfig.model}
                    </Select.Option>
                  )}
                </Select>
              </Field>
            </FieldGroup>

            <Field>
              <FieldLabel>Output format</FieldLabel>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Output format">
                {outputFormats.map((option) => (
                  <Button
                    key={option}
                    size="sm"
                    variant={outputFormat === option ? "primary" : "outline"}
                    aria-pressed={outputFormat === option}
                    onClick={() => setOutputFormat(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </Field>

            <Field>
              <FieldLabel>Enhancement principles</FieldLabel>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Enhancement principles">
                {availablePrinciples.map((option) => {
                  const selected = principles.includes(option)
                  return (
                    <Button
                      key={option}
                      size="sm"
                      variant={selected ? "primary" : "outline"}
                      aria-pressed={selected}
                      onClick={() =>
                        setPrinciples(selected
                          ? principles.filter((principle) => principle !== option)
                          : [...principles, option])
                      }
                    >
                      {option}
                    </Button>
                  )
                })}
              </div>
            </Field>

            <Field>
              <FieldLabel>Tone</FieldLabel>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Tone">
                {tones.map((option) => (
                  <Button
                    key={option}
                    size="sm"
                    variant={tone === option ? "primary" : "outline"}
                    aria-pressed={tone === option}
                    onClick={() => setTone(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </Field>
          </FieldGroup>

          <Button
            onClick={enhancePrompt}
            disabled={isLoading || !originalPrompt.trim() || settings.enabledProviders.length === 0}
            className="w-full"
          >
            <IconSparkles data-icon="inline-start" className={cn(isLoading && "animate-spin")} />
            {isLoading ? "Enhancing..." : "Enhance prompt"}
          </Button>

          {error && <p className="text-body text-destructive">{error}</p>}
        </CardContent>
      </Card>

      <Card className="flex h-full flex-col">
        <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle>Enhanced prompt</CardTitle>
            <CardDescription>Copy the refined prompt directly or review a short explanation of what changed.</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={() => enhancedPrompt && copy(enhancedPrompt, "Enhanced prompt copied to clipboard!")} disabled={!enhancedPrompt || isCopying}>
            {isCopying ? <IconCheck data-icon="inline-start" /> : <IconCopy data-icon="inline-start" />}
            {isCopying ? "Copied!" : "Copy"}
          </Button>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-4">
          <div className="code-pane min-h-[400px] flex-1 overflow-y-auto">
            {enhancedPrompt ? (
              <pre className="whitespace-pre-wrap">{enhancedPrompt}</pre>
            ) : (
              <div className="flex h-full min-h-[360px] items-center justify-center text-center text-muted-foreground">
                <p>Your enhanced prompt will appear here.</p>
              </div>
            )}
          </div>

          {enhancedPrompt && (
            <FieldGroup className="gap-3">
              <Field orientation="horizontal" className="items-center justify-between rounded-md border border-border bg-muted/30 p-3">
                <Label htmlFor="show-explanation-toggle">Show explanation of changes</Label>
                <Switch
                  id="show-explanation-toggle"
                  aria-label="Show explanation of changes"
                  checked={showExplanation}
                  onCheckedChange={setShowExplanation}
                />
              </Field>

              {showExplanation && (
                <div className="rounded-md border border-border bg-muted/30 p-4 text-body">
                  <h3 className="text-card-title">What was enhanced</h3>
                  <ul className="mt-2 ml-4 flex list-disc flex-col gap-1 text-muted-foreground">
                    <li>Added role-based context for <strong className="font-medium text-foreground">{target}</strong></li>
                    <li>Optimized for <strong className="font-medium text-foreground">{activeProviderId ? getProviderDisplayName(activeProviderId) : "selected AI model"}</strong></li>
                    <li>Applied <strong className="font-medium text-foreground">{outputFormat}</strong> formatting</li>
                    <li>Set tone to <strong className="font-medium text-foreground">{tone}</strong></li>
                    {principles.length > 0 && <li>Included principles: {principles.join(", ")}</li>}
                  </ul>
                </div>
              )}
            </FieldGroup>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
