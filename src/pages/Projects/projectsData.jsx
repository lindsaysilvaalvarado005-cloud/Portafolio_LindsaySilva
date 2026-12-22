export const PROJECTS = [
  {
    id: 'proyecto-1',
    file: 'proyecto_01.exe',
    name: 'Proyecto 1',
    short: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    tech: ['Lorem', 'Ipsum', 'Dolor'],
    status: 'COMPLETADO',
    role: 'Lorem ipsum dolor sit amet',
    year: 'Lorem ipsum',
    highlights: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    ],
  },
  {
    id: 'proyecto-2',
    file: 'proyecto_02.exe',
    name: 'Proyecto 2',
    short: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    tech: ['Lorem', 'Ipsum', 'Dolor'],
    status: 'COMPLETADO',
    role: 'Lorem ipsum dolor sit amet',
    year: 'Lorem ipsum',
    highlights: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    ],
  },
  {
    id: 'proyecto-3',
    file: 'proyecto_03.exe',
    name: 'Proyecto 3',
    short: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    tech: ['Lorem', 'Ipsum', 'Dolor'],
    status: 'COMPLETADO',
    role: 'Lorem ipsum dolor sit amet',
    year: 'Lorem ipsum',
    highlights: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    ],
  },
]

export function getProject(id) {
  return PROJECTS.find((project) => project.id === id)
}
