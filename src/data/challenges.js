// Fallback lists. Categories are managed by admins in the database; difficulty levels are fixed.
export const CATEGORIES = ['Technology', 'Business', 'Research', 'Social Impact', 'Design', 'Environment']
export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
