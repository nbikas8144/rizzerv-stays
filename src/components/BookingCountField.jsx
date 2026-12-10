import { bookingCounts } from '../utils/validation'

export function BookingCountField({ name, value, onChange, inStrip = false }) {
  const { min, max } = bookingCounts[name]
  const label = { adults: 'Adults', children: 'Children', rooms: inStrip ? 'Rooms' : 'Number of Rooms' }[name]
  return <label className={inStrip ? 'strip-field' : 'form-field'}>
    <span className={inStrip ? 'field-label' : undefined}>{label}</span>
    <select name={name} value={value} onChange={onChange}>
      {Array.from({ length: max - min + 1 }, (_, index) => index + min).map((count) => (
        <option key={count} value={count}>{count}</option>
      ))}
    </select>
  </label>
}
