# frozen_string_literal: true

require "digest"

module Storage
  class Upload
    include Interactor

    def call
      type = context.type.to_s
      fail!("invalid_file_type", "Unsupported file type") unless StorageFile::FILE_TYPES.include?(type)

      upload = context.file
      io = upload.respond_to?(:tempfile) ? upload.tempfile : upload[:io]
      filename = upload.respond_to?(:original_filename) ? upload.original_filename : upload[:filename]
      content_type = upload.respond_to?(:content_type) ? upload.content_type : upload[:content_type]
      fail!("invalid_file", "File and filename are required") if io.nil? || filename.blank?

      io.rewind if io.respond_to?(:rewind)
      body = io.read
      io.rewind if io.respond_to?(:rewind)
      key = StorageKeyBuilder.build(type: type, filename: filename)
      bucket = StorageBucketResolver.resolve(type)
      Minio::Client.new.put_object(bucket: bucket, key: key, body: body, content_type: content_type)

      context.storage_file = context.organization.storage_files.create!(
        bucket: bucket, object_key: key, filename: filename, file_type: type,
        mime_type: content_type, size_bytes: upload.respond_to?(:size) ? upload.size : (upload[:size] || body.bytesize),
        checksum: Digest::SHA256.hexdigest(body), source: context.source.presence || "upload"
      )
      ComputeUsage.call(organization: context.organization)
    rescue ActiveRecord::RecordInvalid => e
      fail!("validation_error", e.record.errors.full_messages.to_sentence, e.record.errors.to_hash)
    rescue Aws::S3::Errors::ServiceError => e
      fail!("storage_error", e.message)
    end

    private

    def fail!(code, message, details = nil)
      context.fail!(error_code: code, error_message: message, error_details: details)
    end
  end
end
