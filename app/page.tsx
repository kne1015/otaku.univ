import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { QuickMenu } from "@/components/quick-menu"
import { AboutIntro } from "@/components/about-intro"
import { NoticeBoard } from "@/components/notice-board"
import { CampusNews } from "@/components/campus-news"
import { CollegesGrid } from "@/components/colleges-grid"
import { FeaturedFaculty } from "@/components/featured-faculty"
import { CampusMap } from "@/components/campus-map"
import { CourseCatalog } from "@/components/course-catalog"
import { SiteFooter } from "@/components/site-footer"
import { PopupZone } from "@/components/popup-zone"
import { CampusToday } from "@/components/campus-today"

export default function Page() {
  return (
    <>
      <div className="site-shell min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <QuickMenu />
          <AboutIntro />
          <NoticeBoard />
          <CampusNews />
          <CollegesGrid />
          <FeaturedFaculty />
          <CampusMap />
          <CourseCatalog />
        </main>
        <SiteFooter />
        <PopupZone />
      </div>
      <CampusToday />
    </>
  )
}
