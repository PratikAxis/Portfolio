import { person } from '../data/content'
export default function Footer() {
  return (
    <footer className="rule mt-24">
      <div className="wrap label flex flex-wrap justify-between gap-3 py-8" style={{ paddingBottom: 'calc(2rem + env(safe-area-inset-bottom, 0px))' }}>
        <span>© {new Date().getFullYear()} {person.name}</span>
        <span>{person.location}</span>
        <a href="#top" className="hover:text-paper">Back to top</a>
      </div>
    </footer>
  )
}
