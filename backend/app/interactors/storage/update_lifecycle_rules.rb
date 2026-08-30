# frozen_string_literal: true

module Storage
  class UpdateLifecycleRules
    include Interactor

    def call
      rule = context.organization.storage_lifecycle_rule || context.organization.build_storage_lifecycle_rule
      rule.assign_attributes(context.attributes.slice(:temporary_retention_days, :failed_retention_days, :unused_archive_days, :auto_apply))
      rule.save!
      context.lifecycle_rule = rule
    rescue ActiveRecord::RecordInvalid => e
      context.fail!(error_code: "validation_error", error_message: e.record.errors.full_messages.to_sentence, error_details: e.record.errors.to_hash)
    end
  end
end
