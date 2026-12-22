import ReflectiveCard from "@/components/ReflectiveCard"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center gap-6 overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,rgba(112,126,116,0.2),transparent_58%),linear-gradient(145deg,#171a18,#0c0e0d)] p-6 max-[700px]:flex-col">
      <ReflectiveCard
        name="Soumyadeep Das"
        role="him"
        imageSrc="/images/soumya.jpeg"
        webcam={false}
        idLabel="ahem ahem"
        idValue="10052005 👀"
        brightness={1.25}
        tint="#ffffff"
        metalness={1}
        roughness={0.05}
        blurStrength={0.5}
        shine={1}
        glare={0.5}
        grayscale={0}
        warp={0}
        warpScale={1}
        bevel={3}
        tiltStrength={12}
        radius={24}
        enableTilt
        intro
      />
      <ReflectiveCard
        name="Silica Ahmed"
        role="baby"
        imageSrc="/images/WhatsApp Image 2026-12-22 at 3.35.28 AM.jpeg"
        webcam={false}
        idLabel="ek marungi"
        idValue="01052006 🤍"
        tint="#ffffff"
        metalness={1}
        roughness={0.05}
        blurStrength={0.5}
        shine={1}
        glare={0.5}
        grayscale={0}
        warp={0}
        warpScale={1}
        bevel={3}
        tiltStrength={12}
        radius={24}
        enableTilt
        intro
      />
    </main>
  )
}
