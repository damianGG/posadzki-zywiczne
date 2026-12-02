import KalkulatorPosadzkiClient from "./kalkulator-posadzki-client"
import { getCalculatorCatalog } from "@/lib/public-calculator"

async function getCalculatorConfig() {
    try {
        return await getCalculatorCatalog()
    } catch (error) {
        console.error('Error loading calculator config:', error)
        return { surfaceTypes: [], colors: [], services: [], roomTypes: [], concreteStates: [], stepConfigs: [] }
    }
}

export default async function KalkulatorPosadzki({ presetGarage = false, presetLook, presetArea }: { presetGarage?: boolean; presetLook?: string; presetArea?: number } = {}) {
    const calculatorData = await getCalculatorConfig()
    // Do not silently expose stale hard-coded fallback prices when Neon is unavailable.
    if (!calculatorData.surfaceTypes.length || !calculatorData.colors.length ||
        !calculatorData.roomTypes.length) {
        return <section className="mx-auto max-w-3xl px-6 py-16 text-center">
            <h1 className="text-2xl font-semibold">Kalkulator chwilowo niedostępny</h1>
            <p className="mt-3 text-muted-foreground">Nie możemy teraz pobrać aktualnego cennika. Skontaktuj się z nami w sprawie indywidualnej wyceny.</p>
            <a className="mt-6 inline-block font-semibold text-primary underline" href={presetGarage ? "/zamow?miejsce=garaz" + (presetLook ? "&wyglad=" + encodeURIComponent(presetLook) : "") + (presetArea ? "&metraz=" + encodeURIComponent(String(presetArea)) : "") : "/zamow"}>Zapytaj o wycenę</a>
        </section>
    }

    return <KalkulatorPosadzkiClient initialData={calculatorData} presetGarage={presetGarage} presetLook={presetLook} presetArea={presetArea} />
}
