import { SoftbaseHome } from "@/components/softbase-home"
import { Services } from "@/components/softbase-services"
import { Work } from "@/components/softbase-work"
import { Reviews } from "@/components/softbase-reviews"
import { Footer } from "@/components/softbase-footer"

export default function Home() {
  return (
    <main className="sbl-page">
      <SoftbaseHome />
      <Services />
      <Work />
      <Reviews />
      <Footer />
    </main>
  )
}
