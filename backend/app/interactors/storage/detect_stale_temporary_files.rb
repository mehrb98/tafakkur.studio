# frozen_string_literal: true

module Storage
  class DetectStaleTemporaryFiles
    include Interactor

    def call
      context.candidates ||= Hash.new { |hash, key| hash[key] = [] }
      rule = context.organization.storage_lifecycle_rule || context.organization.create_storage_lifecycle_rule!
      context.candidates[:stale_temporary].concat(
        context.organization.storage_files.ready.where(file_type: "temporary").where("created_at < ?", rule.temporary_retention_days.days.ago)
      )
      context.candidates[:failed_generations].concat(
        context.organization.storage_files.where(status: "failed").where("created_at < ?", rule.failed_retention_days.days.ago)
      )
    end
  end
end
