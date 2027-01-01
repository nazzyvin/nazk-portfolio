const github = {
  label: 'GitHub',
  href: 'https://github.com/nazzyvin',
  icon: 'github',
  external: true,
}

const linkedin = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/nazkvincent89',
  icon: 'linkedin',
  external: true,
}

const email = {
  label: 'Email',
  href: 'mailto:nazkvin@gmail.com',
  icon: 'mail',
  external: false,
}

export const socialLinks = [github, linkedin, email]

export const contactLinks = [
  { ...email, value: 'nazkvin@gmail.com' },
  { ...github, value: 'github.com/nazzyvin' },
  { ...linkedin, value: 'linkedin.com/in/nazkvincent89' },
]