import React from "react";

export default function Footer() {
  return (
    <div>
      <footer className='footer sm:footer-horizontal  text-neutral-content items-center p-4 h-20'>
        <aside className='grid-flow-col items-center'>
          <p className='t5'>© 2024 InsightPulse. All rights reserved.</p>
        </aside>
        <nav className='grid-flow-col gap-4 md:place-self-center md:justify-self-end'>
          <a className='t5'>Privacy Policy</a>
          <a className='t5'>Terms of Service</a>
          <a className='t5'>Cookies</a>
          <a className='t5'>Contact</a>
        </nav>
      </footer>
    </div>
  );
}
