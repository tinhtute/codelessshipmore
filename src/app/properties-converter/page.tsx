import { PropertiesConverter } from "@/components/features/properties-converter"
import { PageContainer } from "@/components/layout/page-container"

export default function PropertiesConverterPage() {
  return (
    <PageContainer
      title="Properties converter"
      description="Convert between YAML, properties, Spring @Value, and environment variables"
    >
      <PropertiesConverter />
    </PageContainer>
  )
}