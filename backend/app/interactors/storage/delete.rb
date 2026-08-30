# frozen_string_literal: true

module Storage
  class Delete
    include Interactor

    def call
      file = context.organization.storage_files.find_by(id: context.file_id)
      return context.fail!(error_code: "not_found", error_message: "Storage file not found") unless file

      Minio::Client.new.delete_object(bucket: file.bucket, key: file.object_key)
      file.update!(status: "deleted")
      context.storage_file = file
      ComputeUsage.call(organization: context.organization)
    rescue Aws::S3::Errors::ServiceError => e
      context.fail!(error_code: "storage_error", error_message: e.message)
    end
  end
end
