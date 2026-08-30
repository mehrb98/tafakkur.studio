# frozen_string_literal: true

module StorageFileSerializer
  module_function

  def one(file)
    {
      id: file.id,
      filename: file.filename,
      file_type: file.file_type,
      mime_type: file.mime_type,
      size_bytes: file.size_bytes,
      size: file.size_bytes,
      bucket: file.bucket,
      object_key: file.object_key,
      status: file.status,
      source: file.source,
      checksum: file.checksum,
      created_at: file.created_at,
      updated_at: file.updated_at
    }
  end

  def many(files)
    Array(files).map { |file| one(file) }
  end
end
