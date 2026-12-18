interface CatalogueService {
  id: string;
  provider_id: string;
  name: string;
  modality?: string;
  category?: string;
  service_type?: string;
  body_part?: string;
  description?: string;
  procedure_details?: { specimen?: string };
  is_available?: boolean;
}

interface CatalogueProvider {
  id: string;
  provider_name: string;
  address?: { street?: string; city?: string; state?: string; country?: string };
  services: CatalogueService[];
}

const serviceMatchers: Record<string, RegExp> = {
  mri: /\b(mri|mra)\b/i,
  "ct-scan": /\bct\b/i,
  ultrasound: /\b(ultrasound|echo|echocardiogram|echocardiography)\b/i,
  "x-ray": /\bx[ -]?ray\b/i,
  "health-screenings": /\b(health screenings?|check[ -]?ups?)\b/i,
};

const examMatchers: Record<string, RegExp> = {
  Head: /\b(brain|head|cranial|cranium|skull|cerebral)\b/i,
  Chest: /\b(chest|thorax|thoracic)\b/i,
  Abdomen: /\b(abdomen|abdominal)\b/i,
  Pelvis: /\b(pelvis|pelvic)\b/i,
  "Lower back": /\b(lumbar|lumbosacral|lower back)\b/i,
  Neck: /\b(neck|cervical)\b/i,
  Spine: /\b(spine|spinal|cervical|lumbar|thoracic)\b/i,
  "Hand and wrist": /\b(hand|wrist)\b/i,
  "Foot and ankle": /\b(foot|ankle)\b/i,
  Pregnancy: /\b(pregnancy|obstetric|fetal|foetal)\b/i,
  Heart: /\b(heart|cardiac|echo|echocardiogram|echocardiography)\b/i,
};
examMatchers["Brain / Head"] = examMatchers.Head;

export async function fetchCatalogueProviders(signal: AbortSignal) {
  const providers: CatalogueProvider[] = [];
  let pages = 1;
  for (let page = 1; page <= pages; page++) {
    const response = await fetch('/api/v1/providers/all?limit=25&page=' + page, { signal });
    if (!response.ok) throw new Error("Could not load diagnostic centres.");
    const result = await response.json();
    if (!result.success || !Array.isArray(result.data)) throw new Error("Invalid provider response.");
    providers.push(...result.data);
    pages = result.pagination?.pages ?? 1;
  }
  return providers;
}

export function findCatalogueCentres(providers: CatalogueProvider[], slug: string, exam: string, location: string) {
  return providers.flatMap((provider) => {
    const address = [provider.address?.street, provider.address?.city, provider.address?.state, provider.address?.country]
      .filter(Boolean).join(", ");
    if (!provider.id || !address.toLowerCase().includes(location.toLowerCase())) return [];
    const service = provider.services?.find((item) => {
      if (item.provider_id !== provider.id || !item.id || item.is_available === false) return false;
      const matchesService = slug === "lab-tests"
        ? item.category === "tests" || item.service_type === "laboratory"
        : serviceMatchers[slug]?.test([item.modality, item.name].join(" "));
      const specimen = item.procedure_details?.specimen ?? "";
      const examText = [item.name, item.body_part, item.description, specimen].join(" ").toLowerCase();
      const matchesExam = exam === "Other samples"
        ? Boolean(specimen) && !/\b(blood|serum|plasma|urine)\b/i.test(specimen)
        : !exam || (examMatchers[exam]?.test(examText) ?? examText.includes(exam.toLowerCase()));
      return matchesService && matchesExam;
    });
    return service ? [{ providerId: provider.id, serviceId: service.id, title: service.name, centre: provider.provider_name, address }] : [];
  });
}
