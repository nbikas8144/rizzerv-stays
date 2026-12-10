import { GalleryGrid } from '../components/GalleryGrid'
import { PageHeader } from '../components/PageHeader'
import { hotel } from '../data/websiteData'

export function Gallery() {
  return <>
    <PageHeader eyebrow="Step inside" title="A closer look at your stay."
      description={'Explore photographs of rooms and shared spaces at ' + hotel.name + ' in Bhubaneswar.'} />
    <GalleryGrid />
  </>
}
