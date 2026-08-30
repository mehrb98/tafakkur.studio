# frozen_string_literal: true

module Storage
  class GenerateSignedUrl
    include Interactor

    def call
      file = context.organization.storage_files.where.not(status: "deleted").find_by(id: context.file_id)
      return context.fail!(error_code: "not_found", error_message: "Storage file not found") unless file

      context.storage_file = file
      context.url = Minio::Client.new.presigned_get_url(
        bucket: file.bucket, key: file.object_key, expires_in: context.expires_in.to_i.positive? ? context.expires_in.to_i : 300
      )
    rescue Aws::S3::Errors::ServiceError => e
      context.fail!(error_code: "storage_error", error_message: e.message)
    end
  end
end
