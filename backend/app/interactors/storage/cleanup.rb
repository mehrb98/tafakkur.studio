# frozen_string_literal: true

module Storage
  class Cleanup
    include Interactor

    def call
      action = context.action.to_s
      return context.fail!(error_code: "validation_error", error_message: "Action must be delete or archive") unless %w[delete archive].include?(action)

      files = context.organization.storage_files.where(id: Array(context.file_ids)).where.not(status: "deleted")
      if action == "delete"
        files.find_each { |file| Minio::Client.new.delete_object(bucket: file.bucket, key: file.object_key) }
        files.update_all(status: "deleted", updated_at: Time.current)
      else
        files.update_all(status: "archived", updated_at: Time.current)
      end
      context.organization.storage_cleanup_recommendations.where(id: Array(context.recommendation_ids)).update_all(status: "executed", updated_at: Time.current) if context.recommendation_ids.present?
      context.files = files
      usage_result = ComputeUsage.call(organization: context.organization)
      context.usage = usage_result.usage
      context.overview = usage_result.overview
    rescue Aws::S3::Errors::ServiceError => e
      context.fail!(error_code: "storage_error", error_message: e.message)
    end
  end
end
