import { useCallback, useRef, useState } from 'react'
import { Upload, X, Image } from 'lucide-react'
import { MAX_FILE_SIZE, ACCEPTED_IMAGE_TYPES } from '../../config/constants'
import toast from 'react-hot-toast'

interface FileUploadProps {
  file: File | null
  onFileChange: (file: File | null) => void
}

export function FileUpload({ file, onFileChange }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const validateAndSet = useCallback(
    (f: File) => {
      if (!ACCEPTED_IMAGE_TYPES.includes(f.type)) {
        toast.error('Please upload a valid image (JPEG, PNG, WebP, or GIF)')
        return
      }
      if (f.size > MAX_FILE_SIZE) {
        toast.error('File must be under 5MB')
        return
      }
      onFileChange(f)
    },
    [onFileChange]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const f = e.dataTransfer.files[0]
      if (f) validateAndSet(f)
    },
    [validateAndSet]
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) validateAndSet(f)
  }

  if (file) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800">
        <Image size={20} className="shrink-0 text-primary-600" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{file.name}</p>
          <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
        </div>
        <button
          type="button"
          onClick={() => {
            onFileChange(null)
            if (inputRef.current) inputRef.current.value = ''
          }}
          className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600 dark:hover:bg-gray-700"
        >
          <X size={16} />
        </button>
      </div>
    )
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors ${
        isDragging
          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
          : 'border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500'
      }`}
    >
      <Upload size={24} className="mx-auto mb-2 text-gray-400" />
      <p className="text-sm text-gray-600 dark:text-gray-400">
        <span className="font-medium text-primary-600">Click to upload</span> or drag and drop
      </p>
      <p className="mt-1 text-xs text-gray-500">JPEG, PNG, WebP, or GIF (max 5MB)</p>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(',')}
        onChange={handleChange}
        className="hidden"
      />
    </div>
  )
}
