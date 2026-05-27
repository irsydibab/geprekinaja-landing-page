import {
 FaInstagram,
 FaWhatsapp,
 FaTiktok
} from "react-icons/fa"

function Footer() {
  return (
    <footer className="mt-12 w-full border-t border-outline-variant/10 bg-inverse-surface py-section-gap-sm">
      <div className="mx-auto flex max-w-container-max flex-col items-center justify-between gap-gutter px-margin-mobile md:flex-row md:px-margin-desktop">
        <div className="mb-6 font-display text-2xl font-bold text-primary-fixed md:mb-0">
          GeprekinAja
        </div>

        <div className="flex flex-col items-center gap-6 md:flex-row md:gap-8">
          <a href="#privacy" className="text-surface-variant/80 hover:text-primary-fixed">
            Privacy Policy
          </a>
          <a href="#tos" className="text-surface-variant/80 hover:text-primary-fixed">
            Terms of Service
          </a>
          <a href="#contact" className="text-surface-variant/80 hover:text-primary-fixed">
            Contact Us
          </a>
          <a href="#careers" className="text-surface-variant/80 hover:text-primary-fixed">
            Careers
          </a>
        </div>

        <div className="mt-6 flex items-center gap-4 md:mt-0">
          <a className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-variant/10 font-bold text-primary-fixed hover:bg-primary-fixed hover:text-inverse-surface">
            <FaInstagram size={18}/>
          </a>
          <a className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-variant/10 font-bold text-primary-fixed hover:bg-primary-fixed hover:text-inverse-surface">
            <FaWhatsapp size={18}/>
          </a>
          <a className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-variant/10 font-bold text-primary-fixed hover:bg-primary-fixed hover:text-inverse-surface">
            <FaTiktok size={18}/>
          </a>
        </div>
      </div>

      <div className="mt-12 text-center text-sm text-surface-variant/50">
        © 2026 GeprekinAja. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer