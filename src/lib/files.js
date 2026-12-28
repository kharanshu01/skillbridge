import { supabase } from './supabase.js'

export const MAX_FILE_BYTES = 10 * 1024 * 1024
export const ALLOWED_TYPES = [
  'application/pdf', 'image/png', 'image/jpeg', 'application/zip', 'text/plain',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]

export function checkFile(file) {
  if (file.size > MAX_FILE_BYTES) return 'File is larger than 10 MB.'
  if (!ALLOWED_TYPES.includes(file.type)) return 'Allowed files: PDF, PNG, JPG, ZIP, TXT, Word, PowerPoint, Excel.'
  return ''
}

export async function openFile(path) {
  const { data, error } = await supabase.storage.from('submissions').createSignedUrl(path, 120)
  if (error) return alert('Could not open file: ' + error.message)
  window.open(data.signedUrl, '_blank', 'noopener')
}

export const fileLabel = (path) => (path || '').split('/').pop().replace(/^\d+-/, '')
