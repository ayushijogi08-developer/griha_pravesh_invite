import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { inviteData } from '../data/invite';

function formatIcsUtc(date) {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

function downloadIcsFile() {
  const start = new Date(inviteData.eventDateTime);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Griha Pravesh Invite//EN',
    'BEGIN:VEVENT',
    `UID:griha-pravesh-${start.getTime()}@invite`,
    `DTSTAMP:${formatIcsUtc(new Date())}`,
    `DTSTART:${formatIcsUtc(start)}`,
    `DTEND:${formatIcsUtc(end)}`,
    `SUMMARY:Griha Pravesh & Grah Shanti - ${inviteData.houseName}`,
    `DESCRIPTION:${inviteData.familyName} cordially invites you to our Griha Pravesh & Grah Shanti ceremony. Shubh Muhurat: ${inviteData.muhurat}`,
    `LOCATION:${inviteData.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'griha-pravesh-invitation.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function VenueSection({ lang }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const t = inviteData.translations[lang];
  const telHref = `tel:${inviteData.phone.replace(/\s+/g, '')}`;

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-sage to-butter px-3 py-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="double-gold-frame rounded-sm px-6 py-8 text-center"
      >
        <SectionHeading
          text={t.venueHeading}
          className="font-serif text-lg font-bold uppercase leading-relaxed tracking-[0.18em] text-emerald"
        />

        {/* Ivory & Gold Address Card with Bouncing Map Pin */}
        <div className="mt-5 rounded-md border border-gold bg-ivory px-5 py-6 shadow-sm">
          <motion.div
            aria-hidden="true"
            animate={isInView ? { y: [0, -6, 0] } : { y: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-emerald/15 text-emerald will-change-transform"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path
                fillRule="evenodd"
                d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                clipRule="evenodd"
              />
            </svg>
          </motion.div>

          <h3 className="font-script text-3xl text-ink">
            {inviteData.houseName}
          </h3>
          <p className="mt-2 font-serif text-base leading-relaxed text-ink">
            {inviteData.address}
          </p>
          <p className="mt-2 text-base font-semibold tracking-wider text-emerald">
            {inviteData.phone}
          </p>
        </div>

        {/* Emerald Buttons with Ivory Text & Shine Sweep */}
        <div className="mt-5 flex flex-col gap-3">
          <a
            href={inviteData.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-emerald px-5 py-3 font-serif text-base font-semibold tracking-wider text-ivory shadow-sm transition hover:opacity-95"
          >
            {t.openMap}
          </a>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={downloadIcsFile}
              className="btn-shine inline-flex items-center justify-center rounded-full bg-emerald px-3 py-2.5 font-serif text-base font-semibold tracking-wide text-ivory shadow-sm transition hover:opacity-95"
            >
              {t.addToCalendar}
            </button>

            <a
              href={telHref}
              className="btn-shine inline-flex items-center justify-center rounded-full bg-emerald px-3 py-2.5 font-serif text-base font-semibold tracking-wide text-ivory shadow-sm transition hover:opacity-95"
            >
              {t.callHost}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
