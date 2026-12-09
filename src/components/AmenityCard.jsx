export function AmenityCard({ name, icon: Icon }) {
  return <div className="amenity"><Icon aria-hidden="true" /><p>{name}</p></div>
}
