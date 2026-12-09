import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from '../src/App'
import { BookingProvider } from '../src/context/BookingContext'

export function renderPage(pathname) {
  return renderToString(
    <StaticRouter location={pathname}>
      <BookingProvider><App /></BookingProvider>
    </StaticRouter>,
  )
}
