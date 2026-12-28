export const policies = [
  {
    path: '/privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    sections: [
      [
        'What this covers',
        <>
          This policy covers the Agentic Ideas website, including its documentation and build
          updates. The desktop app runs separately. Viewing a screenshot here doesn’t give the
          website access to your projects or files.
        </>,
      ],
      [
        'When you visit',
        <>
          You can read the site without an account. Vercel hosts these pages and processes request
          information such as your IP address, browser information and requested page to deliver and
          protect the site. See{' '}
          <a href="https://vercel.com/legal/privacy-policy">Vercel’s privacy policy</a> for details.
        </>,
      ],
      [
        'What your browser remembers',
        <>
          The site stores your canvas design preference in your browser. We don’t use advertising
          pixels or analytics scripts in the website code. The <a href="/cookies/">Cookie Policy</a>{' '}
          explains how to clear your preference.
        </>,
      ],
      [
        'External links',
        <>
          If you follow a link to GitHub or another website, that service receives your visit and
          handles it under its own privacy policy.
        </>,
      ],
    ],
  },
  {
    path: '/terms',
    label: 'Terms of Service',
    title: 'Terms and Conditions',
    sections: [
      [
        'Using this website',
        <>
          These terms apply when you visit the Agentic Ideas website, read its documentation or view
          its project updates. Please use the site lawfully and avoid disrupting access for other
          visitors.
        </>,
      ],
      [
        'Development previews',
        <>
          Agentic Ideas is still in development. Screenshots and build notes show the app at the
          time of each update. Features may change, and a preview doesn’t guarantee a release date
          or availability. Public downloads are currently unavailable.
        </>,
      ],
      [
        'Content and code',
        <>
          You may share links to these pages. The text, designs and screenshots belong to their
          respective owners. Please obtain permission for reuse unless applicable law or a license
          already allows it. Any license supplied with the source code governs that code.
        </>,
      ],
      [
        'Availability and accuracy',
        <>
          We may update or remove pages as development progresses. We provide the site as is and
          can’t guarantee uninterrupted access or that every guide reflects the latest build. These
          terms do not limit rights that applicable law protects.
        </>,
      ],
      [
        'Other websites',
        <>
          Links to external services are provided for reference. Their own terms and privacy
          policies apply when you use them.
        </>,
      ],
    ],
  },
  {
    path: '/cookies',
    label: 'Cookie Policy',
    title: 'Cookie Policy',
    sections: [
      [
        'Cookies and local storage',
        <>
          The website code doesn’t set cookies. It uses browser local storage to remember the canvas
          design shown on the homepage. Unlike a cookie, this value isn’t automatically sent with
          each page request.
        </>,
      ],
      [
        'What gets saved',
        <>
          The key <code>agentic-ideas-design</code> holds one design name — Halftone, Dither, Grain
          or Metal. It stays in this browser until you change the design or clear the site’s data.
        </>,
      ],
      [
        'Managing your preference',
        <>
          Choose another design on the homepage to replace the saved value. To remove it, open your
          browser’s privacy settings, find site data for this website and clear it. If you block
          storage, you can still browse the site and switch designs during your visit.
        </>,
      ],
      [
        'Hosting and external services',
        <>
          Vercel may use cookies for traffic protection. Websites you visit through external links
          manage their own cookies. See our <a href="/privacy/">Privacy Policy</a> for more
          information.
        </>,
      ],
    ],
  },
] as const

export function PolicyLinks({ current }: { current: string }) {
  return (
    <div className="policy-links" role="navigation" aria-label="Policies">
      {policies.map(({ path, label }) => (
        <a key={path} href={path + '/'} aria-current={current === path ? 'page' : undefined}>
          {label}
        </a>
      ))}
    </div>
  )
}

export function Policy({ policy }: { policy: (typeof policies)[number] }) {
  return (
    <main className="policy wrap">
      <h1>{policy.title}</h1>
      <p>
        Last updated <time dateTime="2026-12-28">December 28, 2026</time>
      </p>
      {policy.sections.map(([heading, body]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
    </main>
  )
}
