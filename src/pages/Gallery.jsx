import { GalleryGrid } from '../components/GalleryGrid'
import { PageHeader } from '../components/PageHeader'

export function Gallery() {
  return <>
    <PageHeader eyebrow="Step inside" title="A closer look at your stay."
      description="Our rooms, our spaces, our welcome. Explore photographs of the actual Rizzerv Stays property in Bhubaneswar." />
    <GalleryGrid />
  </>
}
